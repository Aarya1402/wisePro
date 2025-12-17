require('dotenv').config();
const express = require('express');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Authentication Server is running');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Auth server running on ${PORT}`));
