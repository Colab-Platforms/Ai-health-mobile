const Report = require('../models/Report.model');
const { analyzeReport } = require('../services/ai.service');
const { uploadImage } = require('../services/upload.service');

exports.uploadReport = async (req, res) => {
  try {
    const { reportType } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a report image' });
    }

    // Upload image to cloud storage
    const imageUrl = await uploadImage(req.file);

    // Analyze report with AI
    const aiAnalysis = await analyzeReport(imageUrl, reportType);

    const report = await Report.create({
      userId: req.user.id,
      reportType,
      imageUrl,
      aiAnalysis
    });

    res.status(201).json({
      success: true,
      report
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user.id })
      .sort({ uploadDate: -1 });
    
    res.json({ success: true, reports });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReportById = async (req, res) => {
  try {
    const report = await Report.findOne({ 
      _id: req.params.id, 
      userId: req.user.id 
    });

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.json({ success: true, report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
