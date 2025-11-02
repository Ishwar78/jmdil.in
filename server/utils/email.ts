import nodemailer from "nodemailer";

const EMAIL_USER = process.env.EMAIL_USER || "";
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD || "";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASSWORD,
  },
});

export async function sendEnquiryEmail(enquiryData: {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  page_source: string;
}) {
  const mailOptions = {
    from: EMAIL_USER,
    to: "jmdinfinitylinks@gmail.com",
    subject: `New Enquiry from ${enquiryData.page_source}`,
    html: `
      <h2>New Enquiry Received</h2>
      <p><strong>Name:</strong> ${enquiryData.name}</p>
      <p><strong>Email:</strong> ${enquiryData.email}</p>
      <p><strong>Phone:</strong> ${enquiryData.phone}</p>
      ${enquiryData.subject ? `<p><strong>Subject:</strong> ${enquiryData.subject}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${enquiryData.message}</p>
      <p><strong>Page Source:</strong> ${enquiryData.page_source}</p>
      <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Enquiry email sent successfully");
    return true;
  } catch (error) {
    console.error("❌ Failed to send enquiry email:", error);
    return false;
  }
}
