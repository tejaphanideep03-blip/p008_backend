import nodemailer  from 'nodemailer';

export async function sendEmail(toEmail)
{
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {user: "tejaphanideep03@gmail.com", pass: "tsdc udfu yqgu pyhd"}
    });

    const ticketId = generateText(6);

    const mailOtions = {
        to: toEmail,
        subject: "Ticket created - Ticket ID: " + ticketId,
        html: `<h3>Support Ticket Created</h3>
               <p>Your ticket has been successfully created.</p>
               <p>Ticket ID: <b>${ticketId}</b></p>
               <p>Status: <b>Open</b></p>
               <p>Out support team will contact you shortly.</p>
               <br/>
               <p>Regards,<br/>Support Team</p>
               `
    };
    try
    {
        await transporter.sendMail(mailOtions);
        return {code: 200, msg: "Support ticket created"};
    }catch(err)
    {
        return {code: 401, msg: err.message};
    }
}

function generateText(length){
    const text = "ABCHEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let ticketid = "";
    for(let i=0; i<length; i++){
        ticketid += text.charAt(Math.floor(Math.random() * text.length));
    }
    return ticketid;
}