const db = require("../models");
const { QueryTypes } = require("sequelize");
const Pricelist = db.pricelists;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.category) {
    res.status(400).send({ message: "Pricelist category can not be empty!" });
    return;
  }

  const pricelist = {
    category: req.body.category,
    plDate: req.body.plDate || new Date().toISOString().slice(0, 10),
    isActive: req.body.isActive !== undefined ? req.body.isActive : true
  };

  Pricelist.create(pricelist)
    .then(data => res.status(201).send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating the Pricelist."
    }));
};

exports.findAll = (req, res) => {
  const category = req.query.category;
  const condition = category ? { category: { [Op.iLike]: `%${category}%` } } : null;

  Pricelist.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving pricelists."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  Pricelist.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Pricelist with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error retrieving Pricelist with id=" + id }));
};

exports.update = (req, res) => {
  const id = req.params.id;
  Pricelist.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Pricelist was updated successfully." });
      else res.status(404).send({ message: `Cannot update Pricelist with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Error updating Pricelist with id=" + id }));
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Pricelist.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Pricelist was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Pricelist with id=${id}.` });
    })
    .catch(() => res.status(500).send({ message: "Could not delete Pricelist with id=" + id }));
};

exports.deleteAll = (req, res) => {
  Pricelist.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Pricelists were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Pricelists."
    }));
};

// Raw SQL 8: Получить каталог книг и итоговые цены для прайс-листа
exports.getPricelistBooks = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT b.id AS "bookId",
            b.title,
            b.author,
            b.isbn,
            pi.price,
            pi.discount_pct AS "discountPct",
            ROUND(pi.price * (1 - pi.discount_pct / 100.0), 2) AS "finalPrice"
     FROM pricelistitems pi
     JOIN books b ON b.id = pi.book_id
     WHERE pi.pricelist_id = :id
     ORDER BY b.title`,
    {
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while getting pricelist books."
    }));
};
