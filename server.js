// server.js
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');



const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));


app.get('/addAllergies', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'addAllergies.html'));
});

// Get guest list from Spring Boot API
app.get('/api/guests', async (req, res) => {
  try {
    const response = await axios.get('http://localhost:8081/api/guest');
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch guests' });
  }
});

//Get guest by ID
app.get('/api/guests/:id', async (req, res) => {
  const guestId = req.params.id;
  try {
    const response = await axios.get(`http://localhost:8081/api/guest/${guestId}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch guest' });
  }
});

// Add new guest
app.post('/api/guests', async (req, res) => {
  try {
    const newGuest = req.body;
    const response = await axios.post('http://localhost:8081/api/guest', newGuest);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add guest' });
  }
});


// Add new allergie
app.post('/api/allergies/add/:id', async (req, res) => {
    const guestId = req.params.id;
  try {
    const newAllergie = req.body;
    const response = await axios.post(`http://localhost:8081/api/allergies/add/${guestId}`, newAllergie);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add allergie' });
  }
});

//Get allergies list by guestID
app.get('/api/allergies/guest/:id', async (req, res) => {
  const guestId = req.params.id;
  try {
    const response = await axios.get(`http://localhost:8081/api/allergies/guest/${guestId}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get Allergies by guestId' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
