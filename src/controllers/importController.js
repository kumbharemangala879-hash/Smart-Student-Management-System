const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const xlsx = require('xlsx');
const pdf = require('pdf-parse');
const Student = require('../models/Student');

exports.importData = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname).toLowerCase();
    
    let studentsData = [];

    if (ext === '.csv') {
      studentsData = await parseCSV(filePath);
    } else if (ext === '.xlsx' || ext === '.xls') {
      studentsData = await parseExcel(filePath);
    } else if (ext === '.json') {
      const rawData = fs.readFileSync(filePath);
      studentsData = JSON.parse(rawData);
    } else if (ext === '.pdf') {
      // Very basic PDF parsing (assuming a specific format or just extracting text blocks)
      // Real-world PDF parsing requires complex layout analysis. We simulate simple text extraction here.
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      studentsData = parseTextData(data.text);
    } else if (ext === '.txt') {
      const text = fs.readFileSync(filePath, 'utf8');
      studentsData = parseTextData(text);
    } else {
      fs.unlinkSync(filePath); // delete unsupported file
      return res.status(400).json({ success: false, message: 'Unsupported file format' });
    }

    // Save to database
    if (studentsData.length > 0) {
      // Using bulk write or individual saves. We'll use individual for simplicity & validation
      let count = 0;
      for (const item of studentsData) {
        if (item.studentId && item.name) {
          // Default mappings if missing
          item.department = item.department || 'Unknown';
          item.semester = item.semester || 1;
          
          let updatedStudent = await Student.findOneAndUpdate({ studentId: item.studentId }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
          
          // Populate Attendance and Marks Collections for the imported student
          const Attendance = require('../models/Attendance');
          const Marks = require('../models/Marks');

          // Create an initial attendance record if doesn't exist for today
          const today = new Date();
          today.setHours(0,0,0,0);
          await Attendance.findOneAndUpdate(
            { studentId: updatedStudent._id, date: { $gte: today } },
            { studentId: updatedStudent._id, date: new Date(), status: item.attendance >= 75 ? 'Present' : 'Absent' },
            { upsert: true, new: true, setDefaultsOnInsert: true }
          );

          // Create initial marks record if doesn't exist
          await Marks.findOneAndUpdate(
            { studentId: updatedStudent._id },
            { studentId: updatedStudent._id, average: item.average || 0, internalMarks: item.internalMarks || 0, semesterMarks: item.semesterMarks || 0 },
            { upsert: true, new: true, setDefaultsOnInsert: true }
          );

          count++;
        }
      }
      fs.unlinkSync(filePath); // Clean up uploaded file
      res.status(200).json({ success: true, message: `Successfully imported ${count} students.` });
    } else {
      fs.unlinkSync(filePath);
      res.status(400).json({ success: false, message: 'No valid data found in file.' });
    }
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ success: false, message: error.message });
  }
};

const parseCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(mapData(data)))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
};

const parseExcel = (filePath) => {
  const workbook = xlsx.readFile(filePath);
  const sheetNameList = workbook.SheetNames;
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetNameList[0]]);
  return data.map(mapData);
};

// Robust text parser using Regex to extract structured data from unstructured PDF text
const parseTextData = (text) => {
  const lines = text.split('\n');
  const results = [];
  
  // Look for patterns like: [Roll Number] [Name] [Attendance %] etc.
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.length < 5) continue;
    
    // Extract Roll Number (e.g., CS24001, 123456)
    const rollMatch = line.match(/\b([A-Z]{2,3}\d{4,}|\d{5,})\b/i);
    // Extract Attendance Percentage
    const attMatch = line.match(/\b(\d{1,3})%\b/);
    
    // Fallback split logic if no clear regex match
    const parts = line.split(/[,|\t]+/);
    
    if (rollMatch || parts.length >= 2) {
      let studentId = rollMatch ? rollMatch[1] : parts[0]?.trim();
      let nameMatch = line.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
      let name = nameMatch ? nameMatch[1] : (parts[1] || 'Unknown Name').trim();
      
      if (studentId && !studentId.toLowerCase().includes('student')) {
        results.push({
          studentId: studentId,
          name: name,
          department: parts.length > 2 ? parts[2]?.trim() : 'Computer Science',
          semester: 4,
          attendance: attMatch ? parseInt(attMatch[1]) : (parseFloat(parts[3]) || 80)
        });
      }
    }
  }
  return results;
};

// Helper to normalize keys
const mapData = (row) => {
  const normalized = {};
  for (const key in row) {
    const lowerKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (lowerKey.includes('id') || lowerKey.includes('roll')) normalized.studentId = row[key];
    else if (lowerKey.includes('name')) normalized.name = row[key];
    else if (lowerKey.includes('dept') || lowerKey.includes('department')) normalized.department = row[key];
    else if (lowerKey.includes('sem')) normalized.semester = parseInt(row[key]) || 1;
    else if (lowerKey.includes('att')) normalized.attendance = parseFloat(row[key]) || 0;
    else normalized[key] = row[key];
  }
  return normalized;
};
