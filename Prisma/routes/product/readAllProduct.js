const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/product/read', async (req, res) => {
    try {
        const products = await prisma.product.findMany();

        if (products.length === 0) {
            res.status(404).json({
                data: [],
                message: 'Data not found'
            });
        }

        res.send({
            data: products,
            message: 'Product list fetched successfully'
        });

    } catch (err) {
        res.status(403).json({
            message: 'Error fetching product list',
            error: err
        });
    }
});

module.exports = router;