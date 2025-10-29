const express = require('express');
const router = express.Router();
const Visit = require('../models/Visit');

// POST /api/track
// payload: { sessionId, userId, referral, page, dwell, device }
router.post('/', async (req, res) => {
  try {
    const { sessionId, userId, referral, page, dwell, device } = req.body;
    if (!sessionId || !page) return res.status(400).json({ ok: false, error: 'sessionId and page required' });

    let visit = await Visit.findOne({ sessionId });
    if (!visit) {
      visit = new Visit({
        sessionId,
        userId: userId || null,
        referral: referral || null,
        pages: [page],
        dwellTimes: [dwell || 0],
        device: device || null
      });
    } else {
      visit.pages.push(page);
      visit.dwellTimes.push(dwell || 0);
    }
    await visit.save();
    return res.json({ ok: true, visit });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
