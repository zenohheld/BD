const db = require("../models");
const PricelistItem = db.pricelistItems;

exports.create = (req, res) => {
  if (!req.body.pricelistId || !req.body.bookId || req.body.price === undefined) {
    res.status(400).send({ message: "Fields pricelistId, bookId, and price are required!" });
    return;
  }

  const item = {
    pricelistId: req.body.pricelistId,
    bookId: req.body.bookId,
    price: req.body.price,
    discountPct: req.body.discountPct !== undefined ? req.body.discountPct : 0
  };

  PricelistItem.create(item)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating the PricelistItem."
    }));
};

exports.findAll = (req, res) => {
  const condition = {};
  if (req.query.pricelistId) condition.pricelistId = req.query.pricelistId;
  if (req.query.bookId) condition.bookId = req.query.bookId;

  PricelistItem.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving pricelist items."
    }));
};

exports.findOne = (req, res) => {
  const { pricelistId, bookId } = req.params;
  PricelistItem.findOne({ where: { pricelistId, bookId } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find PricelistItem (${pricelistId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Error retrieving PricelistItem." }));
};

exports.update = (req, res) => {
  const { pricelistId, bookId } = req.params;
  PricelistItem.update(req.body, { where: { pricelistId, bookId } })
    .then(num => {
      if (num == 1) res.send({ message: "PricelistItem was updated successfully." });
      else res.status(404).send({ message: `Cannot update PricelistItem (${pricelistId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Error updating PricelistItem." }));
};

exports.delete = (req, res) => {
  const { pricelistId, bookId } = req.params;
  PricelistItem.destroy({ where: { pricelistId, bookId } })
    .then(num => {
      if (num == 1) res.send({ message: "PricelistItem was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete PricelistItem (${pricelistId}, ${bookId}).` });
    })
    .catch(() => res.status(500).send({ message: "Could not delete PricelistItem." }));
};

exports.deleteAll = (req, res) => {
  PricelistItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} PricelistItems were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all PricelistItems."
    }));
};
