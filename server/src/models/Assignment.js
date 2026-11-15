const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Vui lòng nhập tên bài tập'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Vui lòng nhập nội dung yêu cầu bài tập'],
    },
    dueDate: {
      type: Date,
      required: [true, 'Vui lòng chọn thời hạn nộp bài'],
    },
    maxScore: {
      type: Number,
      default: 10,
    },
    fileAttachment: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Assignment', assignmentSchema);
