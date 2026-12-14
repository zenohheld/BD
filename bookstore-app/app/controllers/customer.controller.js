const db = require("../models");
const Customer = db.customers;
const Op = db.Sequelize.Op;

// Create and Save a new Customer
exports.create = (req, res) => {
  if (!req.body.fullName || !req.body.email || !req.body.phone) {
    res.status(400).send({
      message: "Fields fullName, email, and phone are required!"
    });
    return;
  }

  const customer = {
    fullName: req.body.fullName,
    email: req.body.email,
    phone: req.body.phone,
    deliveryAddress: req.body.deliveryAddress,
    regDate: req.body.regDate || new Date().toISOString().slice(0, 10)
  };

  Customer.create(customer)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating the Customer."
    }));
};

// Retrieve all Customers
exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Customer.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving customers."
    }));
};

// Find a single Customer by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Customer.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error retrieving Customer with id=" + id }));
};

// Update a Customer by id
exports.update = (req, res) => {
  const id = req.params.id;

  Customer.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Customer was updated successfully." });
      else res.status(404).send({ message: `Cannot update Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error updating Customer with id=" + id }));
};

// Delete a Customer by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Customer.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Customer was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Could not delete Customer with id=" + id }));
};

// Delete all Customers
exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Customers were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Customers."
    }));
};
