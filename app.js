import express from 'express';
import cors from 'cors';
import emailRouter from './controllers/emailController.js';

const app = express();
app.use(cors());            // Enable Cross Origin
app.use(express.json());    //JSON

app.use("/email", emailRouter); //Register the router

app.get("/", (req, res) => {
    res.json("Started.....");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});