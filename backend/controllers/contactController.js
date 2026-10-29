const Contact = require("../models/Contact");

const getAllContacts = async (req, res) => {
  try {
    const Contacts = await Contact.find();

    res.status(200).json(Contacts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Contacts",
      error: error.message,
    });
  }
};

const getOneContact = async (req, res) => {
  try {
    const Contact = await Contact.findById(req.params.id);

    if (!Contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json(Contact);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Contact",
      error: error.message,
    });
  }
};

const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const Contact = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      message: "Contact created successfully",
      Contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create Contact",
      error: error.message,
    });
  }
};





module.exports = {
  getAllContacts,
  getOneContact,
  createContact,
};
