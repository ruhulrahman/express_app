const nodemailer = require("nodemailer");
const handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");

// Email transporter
const transporter = nodemailer.createTransport({
    service: "gmail", // or your preferred service
    auth: {
        user: "your-email@gmail.com",
        pass: "your-email-password"
    }
});

// Compile handlebars template
const compileTemplate = (templateName, data) => {
    const filePath = path.join(__dirname, "templates", `${templateName}.hbs`);
    const source = fs.readFileSync(filePath, "utf-8").toString();
    const template = handlebars.compile(source);
    return template(data);
};

// Send email
const sendEmail = async (to, subject, templateName, templateData) => {
    try {
        const html = compileTemplate(templateName, templateData);
        await transporter.sendMail({
            from: '"Your Name" <your-email@gmail.com>',
            to,
            subject,
            html
        });
        console.log(`Email sent to ${to}`);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = sendEmail;
