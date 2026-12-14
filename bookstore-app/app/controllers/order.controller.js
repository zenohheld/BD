const db = require("../models");
const Order = db.orders;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.customerId || !req.body.pricelistId) {
    res.status(400).send({ message: "Fields customerId and pricelistId are required!" });
    return;
  }

  const order = {
    customerId: req.body.customerId,
    pricelistId: req.body.pricelistId,
    orderDate: req.body.orderDate || new Date().toISOString().slice(0, 10),
    createdTime: req.body.createdTime || "10:00:00",
    paymentTime: req.body.paymentTime || null,
    deliveryTime: req.body.deliveryTime || null,
    deliveryMethod: req.body.deliveryMethod || "Курьер",
    status: req.body.status || "Оформлен"
  };

  Order.create(order)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating the Order."
    }));
};

exports.findAll = (req, res) => {
  const status = req.query.status;
  const condition = status ? { status: { [Op.iLike]: `%${status}%` } } : null;

  Order.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving orders."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  Order.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error retrieving Order with id=" + id }));
};

exports.update = (req, res) => {
  const id = req.params.id;
  Order.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Order was updated successfully." });
      else res.status(404).send({ message: `Cannot update Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error updating Order with id=" + id }));
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Order.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Order was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Could not delete Order with id=" + id }));
};

exports.deleteAll = (req, res) => {
  Order.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Orders were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Orders."
    }));
};
