const mongoose = require('mongoose');

const MarksSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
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
  }
}, { timestamps: true });

module.exports = mongoose.model('Marks', MarksSchema);
