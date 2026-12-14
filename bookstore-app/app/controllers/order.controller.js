const db = require("../models");
const { QueryTypes } = require("sequelize");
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

// Raw SQL 6: Получить все заказы конкретного покупателя (mapToModel)
exports.findByCustomer = (req, res) => {
  const customerId = req.params.customerId;

  db.sequelize.query(
    "SELECT o.* FROM orders o WHERE o.customer_id = :customerId ORDER BY o.order_date DESC, o.id DESC",
    {
      model: Order,
      mapToModel: true,
      replacements: { customerId: customerId },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving customer orders."
    }));
};

// Raw SQL 7: Получить детализацию заказа (книги, количество, цена, скидка, сумма)
exports.getOrderDetails = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT oi.order_id AS "orderId",
            b.id AS "bookId",
            b.title,
            b.author,
            oi.qty,
            pi.price,
            pi.discount_pct AS "discountPct",
            ROUND(oi.qty * pi.price * (1 - pi.discount_pct / 100.0), 2) AS "lineTotal"
     FROM orderitems oi
     JOIN orders o ON o.id = oi.order_id
     JOIN books b ON b.id = oi.book_id
     LEFT JOIN pricelistitems pi ON pi.pricelist_id = o.pricelist_id AND pi.book_id = oi.book_id
     WHERE oi.order_id = :id
     ORDER BY b.id`,
    {
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while getting order details."
    }));
};
