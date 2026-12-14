/**
 * @swagger
 * components:
 *   schemas:
 *     BookCategory:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Художественная литература
 *         description:
 *           type: string
 *           example: Корневая категория художественных произведений
 *         parentCategoryId:
 *           type: integer
 *           nullable: true
 *           example: null
 * tags:
 *   name: BookCategories
 *   description: Управление категориями книг (с иерархией)
 */
module.exports = app => {
  const bookCategories = require("../controllers/book-category.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/bookcategories:
   *   post:
   *     summary: Создать новую категорию книг
   *     tags: [BookCategories]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookCategory'
   *     responses:
   *       201:
   *         description: Категория создана
   */
  router.post("/", bookCategories.create);

  /**
   * @swagger
   * /api/bookcategories:
   *   get:
   *     summary: Получить список всех категорий книг
   *     tags: [BookCategories]
   *     parameters:
   *       - in: query
   *         name: name
   *         schema:
   *           type: string
   *         description: Фильтр по части названия категории
   *     responses:
   *       200:
   *         description: Список категорий
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/BookCategory'
   */
  router.get("/", bookCategories.findAll);

  /**
   * @swagger
   * /api/bookcategories/{id}/subcategories:
   *   get:
   *     summary: Получить дочерние подкатегории заданной категории (raw SQL)
   *     tags: [BookCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Список подкатегорий
   */
  router.get("/:id/subcategories", bookCategories.findSubcategories);

  /**
   * @swagger
   * /api/bookcategories/{id}:
   *   get:
   *     summary: Получить категорию по ID
   *     tags: [BookCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект категории
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/BookCategory'
   */
  router.get("/:id", bookCategories.findOne);

  /**
   * @swagger
   * /api/bookcategories/{id}:
   *   put:
   *     summary: Обновить категорию по ID
   *     tags: [BookCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BookCategory'
   *     responses:
   *       200:
   *         description: Категория обновлена
   */
  router.put("/:id", bookCategories.update);

  /**
   * @swagger
   * /api/bookcategories/{id}:
   *   delete:
   *     summary: Удалить категорию по ID
   *     tags: [BookCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Категория удалена
   */
  router.delete("/:id", bookCategories.delete);

  /**
   * @swagger
   * /api/bookcategories:
   *   delete:
   *     summary: Удалить все категории
   *     tags: [BookCategories]
   *     responses:
   *       200:
   *         description: Все категории удалены
   */
  router.delete("/", bookCategories.deleteAll);

  app.use("/api/bookcategories", router);
};
