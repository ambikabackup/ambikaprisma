const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

router.patch('/product/update', async (req, res) => {
    try {
        const { filter, fields } = req.body;

        if (!filter || !fields) {
            return res.status(422).json({
                data: null,
                message: 'Filter and Fields are required to update product'
            });
        }

        const existingProduct = await prisma.product.findUnique({
            where: filter,
        });

        if (!existingProduct) {
            return res.status(404).json({
                data: null,
                message: 'Product not found with given filter'
            });
        }

        const updatedProduct = await prisma.product.update({
            where: { id: req.body.filter.id },
            data: req.body.fields,
        });

        res.send({ data: updatedProduct, message: 'Product updated successfully' });

    } catch (err) {
        res.status(500).json({ message: 'Error updating product',error: err.message || err });
    }
});

module.exports = router;