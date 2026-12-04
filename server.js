import 'dotenv/config';
import express from 'express';
import { bootstrap } from './src/app.js';
const app = express();
const port = process.env.PORT;




bootstrap(app, express);


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});







