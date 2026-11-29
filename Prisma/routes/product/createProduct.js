const express = require('express')
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/product/create', async (req, res) => {
    try {
        const { productName, price , description, inStock} = req.body;

        if (!productName || price === undefined) {
            throw {
                status: 422,
                message: 'Required fields are missing'
            };
        }

        const newProduct = await prisma.product.create({
            data: req.body
        });

        console.log({
            data: newProduct,
            message: 'Product created successfully'
        });

        res.send({
            data: newProduct,
            message: 'Product created successfully'
        });

    } catch (err) {
        res.status(err.status || 400).json({
            message: 'Error creating product',
            error: err
        });
    }
});

module.exports = router;