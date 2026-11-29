const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.delete('/product/delete/:id', async (req, res) => {
    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(422).json({
                data: null,
                message: 'A valid product ID is required'
            });
        }

        const product = await prisma.product.findUnique({
            where: { id: productId },
        });

        if (!product) {
            return res.status(404).json({
                data: null,
                message: 'Product not found'
            });
        }

        const deletedProduct = await prisma.product.delete({
            where: { id: productId },
        });

        return res.send({
            data: deletedProduct,
            message: 'Product deleted successfully'
        });
    } catch (err) {
        return res.status(500).json({
            message: 'Error deleting product',
            error: err.message
        });
    }
});

module.exports = router;
