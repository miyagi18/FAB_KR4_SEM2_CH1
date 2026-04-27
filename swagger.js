const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Users API',
      version: '1.0.0',
      description: 'REST API для управления пользователями (PostgreSQL + Sequelize)',
      contact: {
        name: 'Student',
        email: 'student@example.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Локальный сервер разработки',
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          required: ['first_name', 'last_name', 'age'],
          properties: {
            id: { type: 'integer', description: 'Уникальный ID', example: 1 },
            first_name: { type: 'string', minLength: 2, maxLength: 100, example: 'Иван' },
            last_name: { type: 'string', minLength: 2, maxLength: 100, example: 'Петров' },
            age: { type: 'integer', minimum: 0, maximum: 150, example: 25 },
            created_at: { type: 'integer', description: 'Unix timestamp создания', example: 1703001234 },
            updated_at: { type: 'integer', description: 'Unix timestamp обновления', example: 1703001234 },
          },
        },
      },
    },
  },
  apis: ['./server.js'],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;