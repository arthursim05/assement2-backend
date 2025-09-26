const express = require("express");
const app = express();
const PORT = 3000;

app.get('/hello', (req, res) => {
    const name = req.query.name || "World";
    res.json({message:`Hello, ${name}!`});
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});