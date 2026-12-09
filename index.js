const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
res.send('Bot aktif');
});
app.listen(port, () => {
console.log(Server berjalan di port ${port});
});
