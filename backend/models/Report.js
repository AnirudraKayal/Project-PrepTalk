const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    jobDescription: {
        type: String,
        required: true,
    },
    extractedSkills: {
        type: [String],
        default: [],
    },
    skillGaps: {
        type: [String],
        default: [],
    },
    interviewQuestions: {
        type: [mongoose.Schema.Types.Mixed],
        default: [],
    },
    matchScore: {
        type: Number,
        default: 0,
    },
    optimizedResumeHTML: {
        type: String,
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
