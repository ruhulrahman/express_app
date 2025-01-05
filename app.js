const express = require("express");
const scheduleEmailJob = require("./cron/emailCron");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/", require("./routes"));

// Start Cron Job
scheduleEmailJob();

module.exports = app;
