module.exports = (sequelize, Sequelize) => {
  const Book = sequelize.define("book", {
    title: {
      type: Sequelize.STRING(150),
      allowNull: false,
      unique: true
    },
    isbn: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    author: {
      type: Sequelize.STRING(120),
      allowNull: false
    },
    publisher: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    publishYear: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    pagesCount: {
      type: Sequelize.INTEGER
    },
    description: {
      type: Sequelize.STRING(256)
    },
    categoryId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return Book;
};
