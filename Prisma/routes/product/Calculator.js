
const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();


// 1. CREATE API - POST
router.post("/create", async (req, res) => {

    try {

        const { numberOne, numberTwo, operator, isActive } = req.body;

        let result;

        if (operator === "+") {
            result = numberOne + numberTwo;
        }
        else if (operator === "-") {
            result = numberOne - numberTwo;
        }
        else if (operator === "*") {
            result = numberOne * numberTwo;
        }
        else if (operator === "/") {
            result = numberOne / numberTwo;
        }
        else {
            return res.json({ message: "Invalid operator" });
        }

        const data = await prisma.calculation.create({

            data: {
                numberOne: numberOne,
                numberTwo: numberTwo,
                operator: operator,
                result: result,
                isActive: isActive
            }

        });

        res.json({
            message: "Data inserted successfully",
            data: data
        });

    }
    catch (error) {
        res.json({ message: error.message });
    }

});


// 2. READ ALL API - GET
router.get("/readAll", async (req, res) => {

    try {

        const data = await prisma.calculation.findMany();

        res.json({
            message: "All records",
            data: data
        });

    }
    catch (error) {
        res.json({ message: error.message });
    }

});


// 3. READ ONE API - GET
router.get("/readOne/:id", async (req, res) => {

    try {

        const id = Number(req.params.id);

        const data = await prisma.calculation.findUnique({

            where: {
                id: id
            }

        });

        res.json({
            message: "Record found",
            data: data
        });

    }
    catch (error) {
        res.json({ message: error.message });
    }

});


// 4. UPDATE API - PATCH
router.patch("/update/:id", async (req, res) => {

    try {

        const id = Number(req.params.id);

        const { numberOne, numberTwo, operator, isActive } = req.body;

        let result;

        if (operator === "+") {
            result = numberOne + numberTwo;
        }
        else if (operator === "-") {
            result = numberOne - numberTwo;
        }
        else if (operator === "*") {
            result = numberOne * numberTwo;
        }
        else if (operator === "/") {
            result = numberOne / numberTwo;
        }
        else {
            return res.json({ message: "Invalid operator" });
        }

        const data = await prisma.calculation.update({

            where: {
                id: id
            },

            data: {
                numberOne: numberOne,
                numberTwo: numberTwo,
                operator: operator,
                result: result,
                isActive: isActive
            }

        });

        res.json({
            message: "Data updated successfully",
            data: data
        });

    }
    catch (error) {
        res.json({ message: error.message });
    }

});


// 5. DELETE API - DELETE
router.delete("/delete/:id", async (req, res) => {

    try {

        const id = Number(req.params.id);

        const data = await prisma.calculation.delete({

            where: {
                id: id
            }

        });

        res.json({
            message: "Data deleted successfully",
            data: data
        });

    }
    catch (error) {
        res.json({ message: error.message });
    }

});


module.exports = router;
