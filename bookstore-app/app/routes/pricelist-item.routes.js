/**
 * @swagger
 * components:
 *   schemas:
 *     PricelistItem:
 *       type: object
 *       required: [pricelistId, bookId, price]
 *       properties:
 *         pricelistId: { type: integer, example: 1 }
 *         bookId: { type: integer, example: 1 }
 *         price: { type: number, example: 790.00 }
 *         discountPct: { type: number, example: 10.00 }
 * tags:
 *   name: PricelistItems
 *   description: Позиции книг в списках цен (составной ключ pricelistId + bookId)
 */
module.exports = app => {
  const pricelistItems = require("../controllers/pricelist-item.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/pricelistitems:
   *   post:
   *     summary: Добавить книгу в прайс-лист
   *     tags: [PricelistItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PricelistItem'
   *     responses:
   *       201: { description: Позиция прайс-листа создана }
   *   get:
   *     summary: Получить все позиции прайс-листов
   *     tags: [PricelistItems]
   *     responses:
   *       200: { description: Список позиций }
   *   delete:
   *     summary: Удалить все позиции прайс-листов
   *     tags: [PricelistItems]
   *     responses:
   *       200: { description: Позиции удалены }
   */
  router.post("/", pricelistItems.create);
  router.get("/", pricelistItems.findAll);

  /**
   * @swagger
   * /api/pricelistitems/{pricelistId}/{bookId}:
   *   get:
   *     summary: Получить позицию прайс-листа по составному ключу
   *     tags: [PricelistItems]
   *     parameters:
   *       - { in: path, name: pricelistId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Объект позиции }
   *   put:
   *     summary: Обновить цену/скидку книги в прайс-листе
   *     tags: [PricelistItems]
   *     parameters:
   *       - { in: path, name: pricelistId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PricelistItem'
   *     responses:
   *       200: { description: Позиция обновлена }
   *   delete:
   *     summary: Удалить позицию прайс-листа
   *     tags: [PricelistItems]
   *     parameters:
   *       - { in: path, name: pricelistId, required: true, schema: { type: integer } }
   *       - { in: path, name: bookId, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Позиция удалена }
   */
  router.get("/:pricelistId/:bookId", pricelistItems.findOne);
  router.put("/:pricelistId/:bookId", pricelistItems.update);
  router.delete("/:pricelistId/:bookId", pricelistItems.delete);
  router.delete("/", pricelistItems.deleteAll);

  app.use("/api/pricelistitems", router);
};
