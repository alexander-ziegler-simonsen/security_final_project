import express from 'express';
import * as dotenv from 'dotenv';

// load dotenv
dotenv.config();

const app = express();
const port = process.env.API_PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  return console.log(`Express is listening at http://localhost:${port}`);
});