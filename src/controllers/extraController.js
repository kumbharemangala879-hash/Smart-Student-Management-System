const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');

exports.getAttendance = async (req, res) => {
  try {
    const students = await Student.find().select('name studentId attendance department');
    const records = await Attendance.find().populate('studentId', 'name studentId');
    res.status(200).json({ success: true, data: { students, records } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMarks = async (req, res) => {
  try {
    const students = await Student.find().select('name studentId internalMarks midSemMarks semesterMarks average gpa department');
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getActivities = async (req, res) => {
  try {
    const students = await Student.find({ activities: { $exists: true, $not: { $size: 0 } } }).select('name studentId activities');
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const pipeline = [
      {
        $group: {
          _id: '$department',
          studentCount: { $sum: 1 },
          avgAttendance: { $avg: '$attendance' },
          avgGpa: { $avg: '$gpa' },
          topPerformer: { $max: { gpa: '$gpa', name: '$name' } }
        }
      }
    ];
    const data = await Student.aggregate(pipeline);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    // Sort by attendance and average marks (simplified scoring)
    const pipeline = [
      {
        $addFields: {
          score: { $add: [{ $multiply: ['$attendance', 0.4] }, { $multiply: ['$average', 0.6] }] }
        }
      },
      { $sort: { score: -1 } },
      { $limit: 10 }
    ];
    const data = await Student.aggregate(pipeline);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
