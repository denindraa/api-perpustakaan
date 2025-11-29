const express = require('express');
const app = express();
const bukuRoute = require('./routes/buku');

app.use(express.json());
app.use(bukuRoute);

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});