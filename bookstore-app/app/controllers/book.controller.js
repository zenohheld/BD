const db = require("../models");
const { QueryTypes } = require("sequelize");
const Book = db.books;
const BookCategory = db.bookCategories;
const Op = db.Sequelize.Op;

// Create and Save a new Book
exports.create = (req, res) => {
  if (!req.body.title || !req.body.isbn || !req.body.categoryId) {
    res.status(400).send({
      message: "Fields title, isbn, and categoryId are required!"
    });
    return;
  }

  const book = {
    title: req.body.title,
    isbn: req.body.isbn,
    author: req.body.author,
    publisher: req.body.publisher,
    publishYear: req.body.publishYear,
    pagesCount: req.body.pagesCount,
    description: req.body.description,
    categoryId: req.body.categoryId
  };

  Book.create(book)
    .then(data => {
      res.status(201).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Book."
      });
    });
};

// Retrieve all Books from the database
exports.findAll = (req, res) => {
  const title = req.query.title;
  const condition = title ? { title: { [Op.iLike]: `%${title}%` } } : null;

  Book.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving books."
      });
    });
};

// Retrieve paged list of Books (Lab 13 — Pager)
exports.findAllPaged = async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const size = Math.max(parseInt(req.query.size, 10) || 10, 1);
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Book.findAndCountAll({
      limit: size,
      offset: offset,
      order: [["id", "ASC"]]
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      pageSize: size,
      items: rows
    });
  } catch (error) {
    console.error("Error fetching paged books:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Find a single Book with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Book.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Book with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Book with id=" + id
      });
    });
};

// Update a Book by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Book.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Book was updated successfully."
        });
      } else {
        res.status(404).send({
          message: `Cannot update Book with id=${id}. Maybe Book was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Book with id=" + id
      });
    });
};

// Delete a Book with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Book.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Book was deleted successfully!"
        });
      } else {
        res.status(404).send({
          message: `Cannot delete Book with id=${id}. Maybe Book was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Book with id=" + id
      });
    });
};

// Delete all Books from the database
exports.deleteAll = (req, res) => {
  Book.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Books were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Books."
      });
    });
};

// Raw SQL 1: Получить название категории книги по id книги
exports.getBookCategoryName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    "SELECT bc.name FROM bookcategories bc LEFT JOIN books b ON bc.id = b.category_id WHERE b.id = :id",
    {
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      res.send({ name: result[0] ? result[0].name : "NO_CATEGORY_ERROR" });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting book category name."
      });
    });
};

// Raw SQL 2: Получить полный объект модели BookCategory для заданной книги (mapToModel)
exports.getBookCategory = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    "SELECT bc.* FROM bookcategories bc LEFT JOIN books b ON bc.id = b.category_id WHERE b.id = :id",
    {
      model: BookCategory,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      if (result[0]) {
        res.send(result[0]);
      } else {
        res.status(404).send({ message: `Category for Book id=${id} was not found.` });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting book category."
      });
    });
};

// Raw SQL 3: Получить все книги заданной категории (mapToModel)
exports.findByCategory = (req, res) => {
  const categoryId = req.params.categoryId;

  db.sequelize.query(
    "SELECT b.* FROM books b WHERE b.category_id = :categoryId ORDER BY b.id",
    {
      model: Book,
      mapToModel: true,
      replacements: { categoryId: categoryId },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving books by category."
      });
    });
};

// Raw SQL 4: Поиск книг по автору (ILIKE + mapToModel)
exports.findByAuthor = (req, res) => {
  const author = req.params.author;

  db.sequelize.query(
    "SELECT b.* FROM books b WHERE b.author ILIKE :author ORDER BY b.publish_year DESC",
    {
      model: Book,
      mapToModel: true,
      replacements: { author: `%${author}%` },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while searching books by author."
      });
    });
};
