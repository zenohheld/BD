const db = require("../models");
const OrderItem = db.orderItems;

exports.create = (req, res) => {
  if (!req.body.orderId || !req.body.bookId || !req.body.qty) {
    res.status(400).send({ message: "Fields orderId, bookId, and qty are required!" });
    return;
  }

  const item = {
    orderId: req.body.orderId,
    bookId: req.body.bookId,
    qty: req.body.qty
  };

  OrderItem.create(item)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating the OrderItem."
    }));
};

exports.findAll = (req, res) => {
  const condition = {};
  if (req.query.orderId) condition.orderId = req.query.orderId;
  if (req.query.bookId) condition.bookId = req.query.bookId;

  OrderItem.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving order items."
    }));
};

exports.findOne = (req, res) => {
  const { orderId, bookId } = req.params;
  OrderItem.findOne({ where: { orderId, bookId } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find OrderItem (${orderId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Error retrieving OrderItem." }));
};

exports.update = (req, res) => {
  const { orderId, bookId } = req.params;
  OrderItem.update(req.body, { where: { orderId, bookId } })
    .then(num => {
      if (num == 1) res.send({ message: "OrderItem was updated successfully." });
      else res.status(404).send({ message: `Cannot update OrderItem (${orderId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Error updating OrderItem." }));
};

exports.delete = (req, res) => {
  const { orderId, bookId } = req.params;
  OrderItem.destroy({ where: { orderId, bookId } })
    .then(num => {
      if (num == 1) res.send({ message: "OrderItem was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete OrderItem (${orderId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Could not delete OrderItem." }));
};

exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} OrderItems were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all OrderItems."
    }));
};
