const express = require('express');
const app = express();
const port = 5226;

app.get('/', (req, res) => {
  res.send('Super beaver');
});

app.listen(port, () => {
  console.log(`Express app listening at http://localhost:${port}`);
});