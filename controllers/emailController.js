import express from 'express';
import cors from 'cors';
import { sendEmail } from '../models/emailManager.js';

const router = express.Router();

router.post("/send", async (req, res) => {
    const response = await sendEmail(req.body.toemail);
    res.json(response);
})

export default router;