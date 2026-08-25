const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/add-user', async (req, res) => {
    console.log('=== API Request Received ===');
    console.log('Request body:', req.body);
    const { name, email} = req.body;

    if (!name || !email){
        console.log('Validation failed: Missing name or email');
        return res.status(400).json({ success: false, message: 'Name aur Email dono zaroori hain!'});
    }

    try {
      console.log('Attempting to insert:', name, email);
      const query = 'INSERT INTO users (name, email) VALUES ( ?, ?)';
      const [result] = await db.execute(query, [name, email]);
      console.log('Insert successful, ID:', result.insertId);

      res.status(200).json({
        success: true,
        message: 'Data successfully added!',
        insertedId: result.insertId
      });
    } catch (error) {
        console.error('Database Error:', error);
        res.status(500).json({ success: false, message: 'Server or Database Error!'});
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));