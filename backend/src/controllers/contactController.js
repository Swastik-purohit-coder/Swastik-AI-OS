const Contact = require("../models/Contact");
const sendContactEmail = require(
  "../services/emailService"
);

exports.createContact = async (req, res) => {
  try {
    const {
      name,
      email,
      subject,
      message,
    } = req.body;

  const contact = await Contact.create({
  name,
  email,
  subject,
  message,
});

await sendContactEmail(
  name,
  email,
  subject,
  message
);

    res.status(201).json({
      success: true,
      contact,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to send message",
    });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 });

    res.json(contacts);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch contacts",
    });
  }
};