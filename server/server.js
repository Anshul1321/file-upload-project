const express = require('express');
const path = require('path');
const fs = require ('fs');

const app = express();
const PORT = 3000;


['upload, 'data']
app.use(express.json());
app.use(express.static(path.join(__direcrotryname, 'public')));

app.use(/api/auth', require('/routes/auth'));
app.use(/api/files', require('/routes/files'));

app.get('/{path}', (req, res) => {
    res.sendFile(path.join(__direcrotryname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`this port is running on //localhost:{PORT}`);
});