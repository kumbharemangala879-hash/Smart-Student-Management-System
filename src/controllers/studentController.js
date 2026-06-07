const Student = require('../models/Student');

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find({});
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    
    // Create an initial attendance record if doesn't exist for today
    const Attendance = require('../models/Attendance');
    const Marks = require('../models/Marks');
    const today = new Date();
    today.setHours(0,0,0,0);
    await Attendance.findOneAndUpdate(
      { studentId: student._id, date: { $gte: today } },
      { studentId: student._id, date: new Date(), status: student.attendance >= 75 ? 'Present' : 'Absent' },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Create initial marks record if doesn't exist
    await Marks.findOneAndUpdate(
      { studentId: student._id },
      { studentId: student._id, average: student.average || 0, internalMarks: student.internalMarks || 0, semesterMarks: student.semesterMarks || 0 },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    let student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    await student.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
