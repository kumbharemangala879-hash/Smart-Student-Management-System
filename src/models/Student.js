const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: [true, 'Please add a student ID (Roll Number)'],
    unique: true
  },
  rollNumber: {
    type: String
  },
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  photo: {
    type: String,
    default: 'default.jpg'
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String
  },
  location: {
    type: String
  },
  bio: {
    type: String
  },
  gender: {
    type: String
  },
  age: {
    type: Number
  },
  parentName: {
    type: String
  },
  department: {
    type: String,
    required: [true, 'Please add a department']
  },
  branch: {
    type: String
  },
  section: {
    type: String
  },
  semester: {
    type: Number,
    required: [true, 'Please add a semester']
  },
  attendance: {
    type: Number,
    default: 0
  },
  internalMarks: {
    type: Number,
    default: 0
  },
  midSemMarks: {
    type: Number,
    default: 0
  },
  semesterMarks: {
    type: Number,
    default: 0
  },
  average: {
    type: Number,
    default: 0
  },
  gpa: {
    type: Number,
    default: 0
  },
  activities: [{
    type: String
  }],
  certifications: [{
    type: String
  }],
  projects: [{
    type: String
  }],
  achievements: [{
    type: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
