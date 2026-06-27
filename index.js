const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ pesan: "API dari VS Code Berhasil Online!" });
});

app.listen(PORT);