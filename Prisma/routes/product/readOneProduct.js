const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/product/read/:id', async (req, res) => {
    try {
        const productId = parseInt(req.params.id);

        const product = await prisma.product.findUnique({
            where: { id: productId },
        });

        if (!product) {
            return res.status(404).json({
                data: null,
                message: 'Product not found'
            });
        }

        res.send({
            data: product,
            message: 'Product fetched successfully'
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error fetching product',
            error: err.message
        });
    }
});

module.exports = router;