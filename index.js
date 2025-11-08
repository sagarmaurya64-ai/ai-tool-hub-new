const express = require('express');
const admin = require('firebase-admin');
const app = express();

const serviceAccount = require('./serviceAccountKey.json');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

app.get('/api/tools', async (req, res) => {
  try {
    const toolsSnapshot = await db.collection('tools').get();
    const tools = [];
    toolsSnapshot.forEach(doc => tools.push(doc.data()));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json(tools);
  } catch (error) {
    res.status(500).send('Error fetching data');
  }
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;