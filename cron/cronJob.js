const cron = require("node-cron");
const sendEmail = require("../services/emailService");

// Schedule the email job
cron.schedule("0 9 * * *", async () => {
    console.log("Running Cron Job: Sending Emails");

    // Example: Sending email to a list of users
    const users = [
        { name: "John Doe", email: "john.doe@example.com" },
        { name: "Jane Smith", email: "jane.smith@example.com" }
    ];

    for (const user of users) {
        await sendEmail(user.email, "Welcome!", "welcome", { name: user.name });
    }
});
