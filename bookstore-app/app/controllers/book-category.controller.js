const db = require("../models");
const { QueryTypes } = require("sequelize");
const BookCategory = db.bookCategories;
const Op = db.Sequelize.Op;

// Create and Save a new BookCategory
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "Category name can not be empty!"
    });
    return;
  }

  const category = {
    name: req.body.name,
    description: req.body.description,
    parentCategoryId: req.body.parentCategoryId || null
  };

  BookCategory.create(category)
    .then(data => {
      res.status(201).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the BookCategory."
      });
    });
};

// Retrieve all BookCategories from the database
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  BookCategory.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving book categories."
      });
    });
};

// Find a single BookCategory with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  BookCategory.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find BookCategory with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving BookCategory with id=" + id
      });
    });
};

// Update a BookCategory by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  BookCategory.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BookCategory was updated successfully."
        });
      } else {
        res.status(404).send({
          message: `Cannot update BookCategory with id=${id}. Maybe BookCategory was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating BookCategory with id=" + id
      });
    });
};

// Delete a BookCategory with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  BookCategory.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BookCategory was deleted successfully!"
        });
      } else {
        res.status(404).send({
          message: `Cannot delete BookCategory with id=${id}. Maybe BookCategory was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete BookCategory with id=" + id
      });
    });
};

// Delete all BookCategories from the database
exports.deleteAll = (req, res) => {
  BookCategory.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} BookCategories were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all BookCategories."
      });
    });
};

// Raw SQL 5: Получить все подкатегории заданной родительской категории (mapToModel)
exports.findSubcategories = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    "SELECT bc.* FROM bookcategories bc WHERE bc.parent_category_id = :id ORDER BY bc.id",
    {
      model: BookCategory,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving subcategories."
      });
    });
};
