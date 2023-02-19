const nodemailer = require('nodemailer');
const config = require('../config/config');
//Email Protocols
const transporter = nodemailer.createTransport({
    host:config.smtpServer,
    port: config.smtpPort,
    auth:{user: config.senderEmail, pass:config.emailPass}
});

module.exports = transporter;