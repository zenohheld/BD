# Bookstore APP

Учебный проект информационной системы **«Книжный магазин»**, демонстрирующий взаимодействие веб-приложения на **Node.js + Express** с реляционной СУБД **PostgreSQL** с использованием ORM **Sequelize**, контейнеризации **Docker Compose** и интерактивной документации **Swagger (OpenAPI 3.0)**.

Проект реализует нормализованную базу данных из **7 взаимосвязанных сущностей** (`bookcategories`, `books`, `customers`, `pricelists`, `orders`, `pricelistitems`, `orderitems`), полный набор REST API (CRUD), параметризованные raw-SQL запросы, постраничную выгрузку каталога (pagination) и спецификацию OpenAPI 3.0.

![Bookstore APP DB schema](db-schema.png)

## Инструкции по установке

### Предварительные требования
- Установленный **Git** (`git -v`)
- **Docker** и **Docker Compose** (для контейнерного запуска)
- **Node.js 18+** и **npm** (для локальной разработки)

### Шаги установки

1. Клонируйте репозиторий и перейдите в директорию проекта:
```bash
git clone https://github.com/zenohheld/BD.git bookstore-project
cd bookstore-project
git checkout 14
```

2. Проверьте переменные окружения в файле `.env`:
```env
POSTGRESDB_USER=postgres
POSTGRESDB_ROOT_PASSWORD=123456
POSTGRESDB_DATABASE=bookstore_db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432

NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

3. Запустите приложение и PostgreSQL в Docker Compose:
```bash
docker compose up -d --build
```

4. Для локального запуска без сборки контейнера Node.js:
```bash
cd bookstore-app
npm install
npm start
```

## Использование

После запуска API доступно по адресу `http://localhost:6868`, а интерактивная документация Swagger UI — по адресу `http://localhost:6868/api-docs`.

### Примеры HTTP-запросов

- **Проверка состояния сервера:**
```bash
curl -s http://localhost:6868/
```

- **Создание категории книг (`POST /api/bookcategories`):**
```bash
curl -X POST http://localhost:6868/api/bookcategories \
  -H "Content-Type: application/json" \
  -d '{"name":"Базы данных","description":"PostgreSQL и SQL","parentCategoryId":2}'
```

- **Получение объекта категории книги через параметризованный SQL-запрос:**
```bash
curl -s http://localhost:6868/api/books/5/category
```

- **Постраничная выгрузка каталога книг (Pager):**
```bash
curl -s "http://localhost:6868/api/books/paged?page=1&size=2"
```

- **Детализация состава заказа с расчётом скидок и сумм:**
```bash
curl -s http://localhost:6868/api/orders/1/details
```

### Основные маршруты API

| Сущность | Базовый маршрут | Поддерживаемые операции |
|---|---|---|
| Категории книг | `/api/bookcategories` | CRUD + `GET /:id/subcategories` |
| Книги | `/api/books` | CRUD + `/paged`, `/by-category/:categoryId`, `/by-author/:author`, `/:id/categoryname`, `/:id/category` |
| Покупатели | `/api/customers` | CRUD |
| Прайс-листы | `/api/pricelists` | CRUD + `GET /:id/books` |
| Заказы | `/api/orders` | CRUD + `/by-customer/:customerId`, `/:id/details` |
| Позиции прайс-листа | `/api/pricelistitems` | CRUD по составному ключу `/:pricelistId/:bookId` |
| Позиции заказа | `/api/orderitems` | CRUD по составному ключу `/:orderId/:bookId` |

## Вклад (Contributing)

Вклад в развитие проекта приветствуется. Для внесения изменений:
1. Создайте форк репозитория (`Fork`).
2. Создайте отдельную ветку для новой функциональности: `git checkout -b feature/my-feature`.
3. Зафиксируйте изменения с понятным описанием: `git commit -m "add new feature"`.
4. Отправьте ветку в удалённый репозиторий и откройте **Pull Request**.

## Документация

- Интерактивная спецификация **Swagger UI**: `http://localhost:6868/api-docs` (JSON-схема OpenAPI 3.0: `/api-docs.json`).
- Ветки лабораторных работ в репозитории:
  - `main` — базовая конфигурация (ЛР № 8)
  - `9` — модели Sequelize (ЛР № 9)
  - `10` — модуль связей `references.model.js` и `DataTypes` (ЛР № 10)
  - `11` — CRUD-контроллеры и маршруты REST API (ЛР № 11)
  - `12` — `snake_case` и нестандартные raw-SQL запросы (ЛР № 12)
  - `13` — документация Swagger OpenAPI 3.0 и постраничная выгрузка (ЛР № 13)
  - `14` — оформление `README.md` и схемы БД (ЛР № 14)
- Внешние ресурсы: [Sequelize v6 Docs](https://sequelize.org/docs/v6/), [Express.js](https://expressjs.com/), [GitHub Markdown Syntax](https://docs.github.com/ru/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).

## Лицензия

Проект распространяется под лицензией **MIT**. Подробнее об условиях использования см. стандартный текст лицензии MIT.

## Контактная информация

- **Автор:** Кайко Алим
- **GitHub:** [https://github.com/zenohheld/BD](https://github.com/zenohheld/BD)
- По вопросам и предложениям открывайте **Issues** в репозитории проекта.

## Благодарности

Проект создан с использованием инструментов с открытым исходным кодом:
- **PostgreSQL** — реляционная СУБД;
- **Sequelize ORM** — объектно-реляционное отображение для Node.js;
- **Express.js** — веб-фреймворк REST API;
- **swagger-ui-express** и **swagger-jsdoc** — генерация документации OpenAPI 3.0;
- **Docker** — контейнеризация приложения и базы данных.
