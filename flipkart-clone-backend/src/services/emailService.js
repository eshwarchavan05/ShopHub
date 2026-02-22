const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

const sendEmail = async (options) => {
    // Create transporter
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    // Read template
    let html = '';
    if (options.template) {
        const templatePath = path.join(__dirname, `../templates/${options.template}.html`);
        // Ensure templates directory exists or handle error, for now we assume it exists or will be created.
        // Ideally we should check if file exists.
        if (fs.existsSync(templatePath)) {
            html = fs.readFileSync(templatePath, 'utf-8');

            // Replace variables
            Object.keys(options.data).forEach(key => {
                html = html.replace(new RegExp(`{{${key}}}`, 'g'), options.data[key]);
            });
        } else {
            console.warn(`Template not found: ${templatePath}`);
        }
    }

    // Mail options
    const mailOptions = {
        from: `Flipkart Clone <${process.env.EMAIL_FROM}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
        html: html || options.message
    };

    // Send email
    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
