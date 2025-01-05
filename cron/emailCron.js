const cron = require("node-cron");
const sendEmail = require("../services/emailService");
require("dotenv").config();

// Schedule the email-sending task
const scheduleEmailJob = () => {
    const schedule = process.env.CRON_SCHEDULE || "0 9 * * *";

    cron.schedule(schedule, async () => {
        console.log("Running scheduled email job...");

        const users = [
            { name: "John Doe", email: "john.doe@example.com" },
            { name: "Jane Smith", email: "jane.smith@example.com" },
        ];

        for (const user of users) {
            await sendEmail(user.email, "Welcome!", "welcome", { name: user.name });
        }
    });

    console.log(`Cron job scheduled with: ${schedule}`);
};

module.exports = scheduleEmailJob;
