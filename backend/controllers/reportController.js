const Report = require('../models/Report');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const { analyzeResume } = require('../services/geminiService');
const { generatePdfFromHtml } = require('../services/puppeteerService');

const generateReport = async (req, res) => {
    try {
        const { jobDescription } = req.body;
        const file = req.file;

        if (!jobDescription || !file) {
            return res.status(400).json({ message: 'Please provide both resume PDF and job description.' });
        }

        // Parse PDF
        const dataBuffer = fs.readFileSync(file.path);
        const pdfData = await pdfParse(dataBuffer);
        const resumeText = pdfData.text;

        // Clean up uploaded file
        fs.unlinkSync(file.path);

        // Call Gemini Service
        const aiAnalysis = await analyzeResume(resumeText, jobDescription);

        // Save Report to DB
        const report = await Report.create({
            user: req.user._id,
            jobDescription,
            matchScore: aiAnalysis.matchScore || 0,
            extractedSkills: aiAnalysis.extractedSkills,
            skillGaps: aiAnalysis.skillGaps,
            interviewQuestions: aiAnalysis.interviewQuestions,
            optimizedResumeHTML: aiAnalysis.optimizedResumeHTML,
        });

        res.status(201).json(report);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const getReports = async (req, res) => {
    try {
        const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getReportById = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        // Check user
        if (report.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.status(200).json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const downloadResumePdf = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        // Check user
        if (report.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const pdfBuffer = await generatePdfFromHtml(report.optimizedResumeHTML);

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Length': pdfBuffer.length,
            'Content-Disposition': `attachment; filename="ATS_Optimized_Resume.pdf"`,
        });

        res.send(pdfBuffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteReport = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }

        // Check user
        if (report.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await report.deleteOne();
        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    generateReport,
    getReports,
    getReportById,
    downloadResumePdf,
    deleteReport
};
