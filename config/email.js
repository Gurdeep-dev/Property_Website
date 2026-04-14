const nodemailer = require('nodemailer');

// Email configuration - Uses environment variables from .env file
const emailConfig = {
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password' // Use app-specific password from Google Account
  }
};

console.log('📧 Email Configuration:');
console.log('   Service:', emailConfig.service);
console.log('   User:', process.env.EMAIL_USER ? '✓ Configured' : '✗ Not configured - Check .env file');
console.log('   Password:', process.env.EMAIL_PASSWORD ? '✓ Configured' : '✗ Not configured - Check .env file');

const transporter = nodemailer.createTransport(emailConfig);

// Verify email configuration on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email configuration error:', error.message);
    console.error('⚠️  Inquiries will NOT be sent via email. Configure .env file with valid Gmail credentials.');
  } else {
    console.log('✅ Email service is ready. Inquiries will be sent to admin.');
  }
});

const sendEmail = async (to, subject, html) => {
  try {
    console.log(`📨 Sending email to: ${to}`);
    const mailOptions = {
      from: emailConfig.auth.user,
      to: to,
      subject: subject,
      html: html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.response);
    return info;
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    console.error('Details:', error);
    throw error;
  }
};

module.exports = {
  transporter,
  sendEmail,
  emailConfig
};
