const fs = require('fs');
const path = require('path');
const { sendEmail } = require('../config/email');

const inquiriesFile = path.join(__dirname, '../data/inquiries.json');

const getAllInquiries = () => {
  try {
    const data = fs.readFileSync(inquiriesFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveInquiries = (inquiries) => {
  fs.writeFileSync(inquiriesFile, JSON.stringify(inquiries, null, 2));
};

const createInquiry = async (inquiryData, adminEmail) => {
  try {
    const inquiries = getAllInquiries();
    const newInquiry = {
      id: Date.now().toString(),
      ...inquiryData,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    inquiries.push(newInquiry);
    saveInquiries(inquiries);

    // Send email to admin
    const emailHtml = `
      <h2>New Land Inquiry</h2>
      <p><strong>Name:</strong> ${inquiryData.name}</p>
      <p><strong>Email:</strong> ${inquiryData.email}</p>
      <p><strong>Phone:</strong> ${inquiryData.phone}</p>
      <p><strong>Land:</strong> ${inquiryData.landTitle}</p>
      <p><strong>Message:</strong></p>
      <p>${inquiryData.message.replace(/\n/g, '<br>')}</p>
      <p><strong>Received on:</strong> ${new Date().toLocaleString()}</p>
    `;

    await sendEmail(adminEmail, `New Inquiry for ${inquiryData.landTitle}`, emailHtml);

    return newInquiry;
  } catch (error) {
    console.error('Error creating inquiry:', error);
    throw error;
  }
};

const getInquiriesByLand = (landId) => {
  const inquiries = getAllInquiries();
  return inquiries.filter(inquiry => inquiry.landId === landId);
};

const updateInquiryStatus = (id, status) => {
  const inquiries = getAllInquiries();
  const index = inquiries.findIndex(inquiry => inquiry.id === id);
  if (index !== -1) {
    inquiries[index].status = status;
    saveInquiries(inquiries);
    return inquiries[index];
  }
  return null;
};

module.exports = {
  createInquiry,
  getAllInquiries,
  getInquiriesByLand,
  updateInquiryStatus
};
