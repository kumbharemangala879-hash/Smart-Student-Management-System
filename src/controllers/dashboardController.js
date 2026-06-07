const Student = require('../models/Student');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    
    // Aggregation for Departments and Attendance
    const pipeline = [
      {
        $group: {
          _id: null,
          departments: { $addToSet: '$department' },
          avgAttendance: { $avg: '$attendance' },
          topPerformer: { $max: { gpa: '$gpa', name: '$name', department: '$department' } }
        }
      }
    ];

    const aggResult = await Student.aggregate(pipeline);
    
    let totalDepartments = 0;
    let averageAttendance = 0;
    let topPerformer = null;

    if (aggResult.length > 0) {
      totalDepartments = aggResult[0].departments.length;
      averageAttendance = aggResult[0].avgAttendance ? aggResult[0].avgAttendance.toFixed(2) : 0;
      topPerformer = aggResult[0].topPerformer;
    }

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalDepartments,
        averageAttendance,
        topPerformer: topPerformer ? { name: topPerformer.name, gpa: topPerformer.gpa, department: topPerformer.department } : null,
        recentActivities: [
          { id: 1, action: "System Upgrade Completed", time: "Just now" },
          { id: 2, action: "Student Cards layout changed to horizontal", time: "1 hr ago" }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
