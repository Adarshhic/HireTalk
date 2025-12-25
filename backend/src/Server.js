import express from 'express'
import path from 'path';
import { ENV } from './lib/env.js';
const app = express();

const __dirname = path.resolve();

app.get('/health', (req, res) => {
    res.status(200).json({ message: "api is running ........." });
});
app.get('/books', (req, res) => {
    res.status(200).json({ message: "booking api endpoint" });
});
// make our app ready for deployment
if (ENV.Node_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    app.get(/.*/, (req, res) => {
        res.sendFile(path.resolve(__dirname, '../frontend/dist/index.html'));
});
}
 
app.listen(ENV.PORT , () => {
    console.log("Server is running on port",ENV.PORT);
});
