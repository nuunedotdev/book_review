const express = require('express');
const app = express();

const PORT = 9800;

app.get('/', (req, res) => {
    res.send('Working');
})

app.listen(PORT, (req, res) => {
    console.log(`server is running on http://localhost:${PORT}`);
})