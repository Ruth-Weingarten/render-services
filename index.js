// 1. Load variables from the .env file into process.env
require('dotenv').config();

// 2. Create the server
const express = require('express');
const app = express();

// 3. One GET route: ask Render for the list of services and return it as JSON
app.get('/services', async (req, res) => {
  try {
    const response = await fetch('https://api.render.com/v1/services?limit=20', {
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${process.env.RENDER_API_KEY}`
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Listen on the port Render gives us, or 3001 locally
const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}`));
