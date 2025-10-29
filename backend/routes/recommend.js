const express = require('express');
const axios = require('axios');
const Visit = require('../models/Visit');
const router = express.Router();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001';

// POST /api/recommend
// payload: { sessionId, sampleText (optional), imageBase64 (optional) }
router.post('/', async (req, res) => {
  try {
    const { sessionId, sampleText, imageBase64 } = req.body;

    // Call AI service
    const aiResp = await axios.post(`${AI_SERVICE_URL}/analyze`, { sampleText, imageBase64 }, { timeout: 15000 });
    const { mood, suggestions, layoutPrompt, designImage } = aiResp.data;

    // Save mood in visit doc
    if (sessionId) {
      await Visit.findOneAndUpdate({ sessionId }, { mood }, { new: true, upsert: false });
    }

    return res.json({ ok: true, mood, suggestions, layoutPrompt, designImage });
  } catch (err) {
    console.error('recommend error', err.response ? err.response.data : err.message);
    return res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
