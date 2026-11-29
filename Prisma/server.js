const express = require('express');
const cors = require('cors');
const createProduct = require('./routes/product/createProduct');
const readAllProduct = require('./routes/product/readAllProduct');
const readOneProduct = require('./routes/product/readOneProduct');
const updateProduct = require('./routes/product/updateProduct');
const deleteProduct = require('./routes/product/deleteProduct');

const PORT = 3500;
const app = express();

app.use(express.json());
app.use(cors());

app.use('/api', createProduct);
app.use('/api', readAllProduct);
app.use('/api', readOneProduct);
app.use('/api', updateProduct);
app.use('/api', deleteProduct);

const calculator = require('./routes/product/Calculator');
app.use('/api/calculator', calculator); 

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});