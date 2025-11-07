import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import 'dotenv/config';

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
import productRoutes from './routes/products.js';
app.use('/api/products', productRoutes);

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Product CRUD API is running!',
        endpoints: {
            'GET /api/products': 'Get all products',
            'POST /api/products': 'Create a new product',
            'GET /api/products/:id': 'Get product by ID',
            'PUT /api/products/:id': 'Update product by ID',
            'DELETE /api/products/:id': 'Delete product by ID',
            'GET /api/products/category/:category': 'Get products by category',
            'GET /api/products/search/:query': 'Search products'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});