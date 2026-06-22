const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bookstore Management API',
      version: '1.0.0',
      description:
        'A comprehensive RESTful API for managing a bookstore. Supports user authentication, book catalog management, and order processing.',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token obtained from /api/login or /api/register',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109ca' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            role: { type: 'string', enum: ['customer', 'admin'], example: 'customer' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Book: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109cb' },
            title: { type: 'string', example: 'The Great Gatsby' },
            author: { type: 'string', example: 'F. Scott Fitzgerald' },
            price: { type: 'number', example: 14.99 },
            genre: {
              type: 'string',
              enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Fantasy', 'Mystery', 'Romance', 'Self-Help', 'Children', 'Other'],
              example: 'Fiction',
            },
            stock: { type: 'integer', example: 25 },
            isbn: { type: 'string', example: '978-0-7432-7356-5' },
            description: { type: 'string', example: 'A novel about the American Dream.' },
            imageUrl: { type: 'string', example: 'https://picsum.photos/seed/978-0-7432-7356-5/400/600' },
            rating: { type: 'number', minimum: 0, maximum: 5, example: 4.2 },
            numReviews: { type: 'integer', example: 128 },
            featured: { type: 'boolean', example: true },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        BookInput: {
          type: 'object',
          required: ['title', 'author', 'price', 'genre', 'stock', 'isbn', 'description'],
          properties: {
            title: { type: 'string', example: 'The Great Gatsby' },
            author: { type: 'string', example: 'F. Scott Fitzgerald' },
            price: { type: 'number', minimum: 0, example: 14.99 },
            genre: {
              type: 'string',
              enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Fantasy', 'Mystery', 'Romance', 'Self-Help', 'Children', 'Other'],
              example: 'Fiction',
            },
            stock: { type: 'integer', minimum: 0, example: 25 },
            isbn: { type: 'string', example: '978-0-7432-7356-5' },
            description: { type: 'string', example: 'A novel about the American Dream.' },
            imageUrl: { type: 'string', example: 'https://picsum.photos/seed/978-0-7432-7356-5/400/600' },
            rating: { type: 'number', minimum: 0, maximum: 5, example: 4.2 },
            featured: { type: 'boolean', example: false },
          },
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '60d0fe4f5311236168a109cc' },
            user: {
              oneOf: [
                { type: 'string', example: '60d0fe4f5311236168a109ca' },
                { $ref: '#/components/schemas/User' },
              ],
            },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  book: { type: 'string', example: '60d0fe4f5311236168a109cb' },
                  title: { type: 'string', example: 'The Great Gatsby' },
                  quantity: { type: 'integer', minimum: 1, example: 2 },
                  price: { type: 'number', example: 14.99 },
                },
              },
            },
            totalPrice: { type: 'number', example: 29.98 },
            status: {
              type: 'string',
              enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
              example: 'pending',
            },
            paymentStatus: {
              type: 'string',
              enum: ['pending', 'paid', 'failed'],
              example: 'pending',
            },
            shippingAddress: {
              type: 'object',
              properties: {
                street: { type: 'string', example: '123 Main St' },
                city: { type: 'string', example: 'New York' },
                state: { type: 'string', example: 'NY' },
                zipCode: { type: 'string', example: '10001' },
                country: { type: 'string', example: 'USA' },
              },
            },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        OrderInput: {
          type: 'object',
          required: ['items', 'shippingAddress'],
          properties: {
            items: {
              type: 'array',
              minItems: 1,
              items: {
                type: 'object',
                required: ['book', 'quantity'],
                properties: {
                  book: { type: 'string', description: 'Book ID', example: '60d0fe4f5311236168a109cb' },
                  quantity: { type: 'integer', minimum: 1, example: 2 },
                },
              },
            },
            shippingAddress: {
              type: 'object',
              required: ['street', 'city', 'state', 'zipCode', 'country'],
              properties: {
                street: { type: 'string', example: '123 Main St' },
                city: { type: 'string', example: 'New York' },
                state: { type: 'string', example: 'NY' },
                zipCode: { type: 'string', example: '10001' },
                country: { type: 'string', example: 'USA' },
              },
            },
          },
        },
      },
    },
    tags: [
      { name: 'Auth', description: 'Authentication and user management' },
      { name: 'Books', description: 'Book catalog operations' },
      { name: 'Orders', description: 'Order management' },
    ],
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
