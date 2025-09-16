const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Firebase Admin SDK
// Note: You need to add your service account key file
try {
  const serviceAccount = require('./firebase-service-account.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log('Firebase Admin initialized successfully');
} catch (error) {
  console.log('Firebase Admin initialization failed:', error.message);
  console.log('Please add your firebase-service-account.json file');
}

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Push Notification Server is running!',
    endpoints: {
      'POST /send-notification': 'Send push notification to specific token',
      'POST /send-topic-notification': 'Send push notification to topic',
      'POST /subscribe-to-topic': 'Subscribe token to topic',
      'POST /unsubscribe-from-topic': 'Unsubscribe token from topic'
    }
  });
});

// Send notification to specific device token
app.post('/send-notification', async (req, res) => {
  try {
    const { token, title, body, data } = req.body;

    if (!token || !title || !body) {
      return res.status(400).json({
        error: 'token, title, and body are required'
      });
    }

    const message = {
      notification: {
        title: title,
        body: body
      },
      data: data || {},
      token: token
    };

    const response = await admin.messaging().send(message);
    
    res.json({
      success: true,
      messageId: response,
      message: 'Notification sent successfully'
    });

  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({
      error: 'Failed to send notification',
      details: error.message
    });
  }
});

// Send notification to topic
app.post('/send-topic-notification', async (req, res) => {
  try {
    const { topic, title, body, data } = req.body;

    if (!topic || !title || !body) {
      return res.status(400).json({
        error: 'topic, title, and body are required'
      });
    }

    const message = {
      notification: {
        title: title,
        body: body
      },
      data: data || {},
      topic: topic
    };

    const response = await admin.messaging().send(message);
    
    res.json({
      success: true,
      messageId: response,
      message: 'Topic notification sent successfully'
    });

  } catch (error) {
    console.error('Error sending topic notification:', error);
    res.status(500).json({
      error: 'Failed to send topic notification',
      details: error.message
    });
  }
});

// Subscribe to topic
app.post('/subscribe-to-topic', async (req, res) => {
  try {
    const { tokens, topic } = req.body;

    if (!tokens || !topic) {
      return res.status(400).json({
        error: 'tokens and topic are required'
      });
    }

    const tokensArray = Array.isArray(tokens) ? tokens : [tokens];
    const response = await admin.messaging().subscribeToTopic(tokensArray, topic);
    
    res.json({
      success: true,
      response: response,
      message: `Successfully subscribed ${tokensArray.length} token(s) to topic: ${topic}`
    });

  } catch (error) {
    console.error('Error subscribing to topic:', error);
    res.status(500).json({
      error: 'Failed to subscribe to topic',
      details: error.message
    });
  }
});

// Unsubscribe from topic
app.post('/unsubscribe-from-topic', async (req, res) => {
  try {
    const { tokens, topic } = req.body;

    if (!tokens || !topic) {
      return res.status(400).json({
        error: 'tokens and topic are required'
      });
    }

    const tokensArray = Array.isArray(tokens) ? tokens : [tokens];
    const response = await admin.messaging().unsubscribeFromTopic(tokensArray, topic);
    
    res.json({
      success: true,
      response: response,
      message: `Successfully unsubscribed ${tokensArray.length} token(s) from topic: ${topic}`
    });

  } catch (error) {
    console.error('Error unsubscribing from topic:', error);
    res.status(500).json({
      error: 'Failed to unsubscribe from topic',
      details: error.message
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} for API documentation`);
});