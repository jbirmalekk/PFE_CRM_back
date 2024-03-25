const nodemailer = require('nodemailer');

const sendEMail = async (option)=>{
    //create a tronsporter
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
             user: process.env.EMAIL_USER,
             pass: process.env.EMAIL_PASSWORD,
        },
    })
    //define email options
    const emailOptions = {
        from: 'MalekJ support<malekjbir12@gmail.com>',
        to: option.email,
        subject: option.subject,
        text: option.message,
    };
    
    await transporter.sendEMail(emailOptions);

}
module.exports = sendEMail ;

// module.exports = { sendVerificationEmail };