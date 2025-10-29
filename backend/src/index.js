require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const { connect } = require('../utils/mongo');

const trackRouter = require('../routes/track');
const recommendRouter = require('../routes/recommend');

const app = express();
app.use(cors({ origin: true }));
app.use(bodyParser.json({ limit: '10mb' }));
app.use(morgan('dev'));

app.use('/api/track', trackRouter);
app.use('/api/recommend', recommendRouter);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/adaptive_mood';

connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log('Backend running on port', PORT));
}).catch(err => {
  console.error('Mongo connection failed', err);
  process.exit(1);
});
