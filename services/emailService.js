const transporter = require("../config/emailTransport");
const handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");

// Compile Handlebars template
const compileTemplate = (templateName, data) => {
    const filePath = path.join(__dirname, "../templates", `${templateName}.hbs`);
    const source = fs.readFileSync(filePath, "utf-8").toString();
    const template = handlebars.compile(source);
    return template(data);
};

// Send Email
const sendEmail = async (to, subject, templateName, templateData) => {
    try {
        const html = compileTemplate(templateName, templateData);
        await transporter.sendMail({
            from: `"Your App Name" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });
        console.log(`Email sent to ${to}`);
    } catch (error) {
        console.error("Error sending email:", error.message);
    }
};

module.exports = sendEmail;
