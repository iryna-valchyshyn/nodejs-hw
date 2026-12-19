
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Notes API',
      version: '1.0.0',
      description: 'API documentation for Notes Express server',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local server',
      },
    ],
  },
  apis: ['./src/server.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

// Middleware
app.use(cors());
app.use(express.json());
app.use(pinoHttp());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// GET /notes
/**
 * @swagger
 * /notes:
 *   get:
 *     summary: Get all notes
 *     description: Retrieve all notes
 *     responses:
 *       200:
 *         description: Successfully retrieved all notes
 */
app.get('/notes', (req, res) => {
  res.status(200).json({
    message: 'Retrieved all notes',
  });
});

// GET /notes/:noteId
/**
 * @swagger
 * /notes/{noteId}:
 *   get:
 *     summary: Get note by ID
 *     parameters:
 *       - in: path
 *         name: noteId
 *         required: true
 *         schema:
 *           type: string
 *         description: Note ID
 *     responses:
 *       200:
 *         description: Successfully retrieved note
 */
app.get('/notes/:noteId', (req, res) => {
  const { noteId } = req.params;

  res.status(200).json({
    message: `Retrieved note with ID: ${noteId}`,
  });
});

// GET /test-error
/**
 * @swagger
 * /test-error:
 *   get:
 *     summary: Test server error
 *     description: Simulates a server error
 *     responses:
 *       500:
 *         description: Simulated server error
 */
app.get('/test-error', () => {
  throw new Error('Simulated server error');
});

// Middleware 404
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

// Middleware 500
app.use((err, req, res, _next) => {
  console.error(err);

  res.status(500).json({
    message: err.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
