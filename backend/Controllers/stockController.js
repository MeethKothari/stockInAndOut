const Stock = require("../models/stock");

const getStock = async(req, res) => {
    try {
        const inventory = await Stock.find().sort({ updatedAt: -1 })
        return res.status(200).send(inventory)
    } catch (error) {
        console.log(error);
        return res.status(500).send({ 
            message: 'Failed to fetch stocks', 
            error: err.message 
        })
    }
}

const addStock = async(req, res) => {
    try {
        const { name, quantity, unit } = req.body;
        const qty = Number(quantity);

        if ( !name || !name.trim() || !Number.isFinite(qty) || qty <= 0 ) {
            return res.status(400).send({ message: 'Valid Stock name and positive quantity are required!!' })
        }

        const cleanName = name.trim(); // clear unwanted space
        const cleanUnit = unit || 'pcs'; // default value

        // 1. Check if this item + unit already exists (case-insensitive)
        let stock = await Stock.findOne({
            name: new RegExp(`^${cleanStockItemRegex(cleanName)}`, 'i'),
            unit: cleanUnit
        })

        const newMovement = {
            type: 'IN',
            quantity: qty,
        }

        if (stock) {
            // 2a: Existing item => increase quantity and log movement
            stock.quantity = stock.quantity + qty;
            stock.movements.push(newMovement);
            await stock.save();
            return res.status(201).send({ 
                message: 'New Stock added in the inventory', 
                stock: stock 
            });
        } else {
            // 2b: New item: create a new stock record 
            stock = await Stock.create({
                name: cleanName,
                quantity: qty,
                unit: cleanUnit,    
                movements: [newMovement],
            })

            return res.status(201).send({ 
                message: 'New Stock added in the inventory', 
                stock: stock 
            })
        }

        // helper function
        function cleanStockItemRegex(text) {
            return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send({ 
            message: 'Failed to add inventory', 
            error: err.message 
        })
    }
}

const removeStock = async(req, res) => {
    try {
        const stockToRemove = req.params.id;
        const qntToRemove = Number(req.body.quantity);

        if (!Number.isFinite(qntToRemove) || qntToRemove <= 0){
            return res.status(400).send({
                message: 'Quantity to stock out must be greater than 0.',
            })
        }

        const checkInDB = await Stock.findById(stockToRemove);

        if (!checkInDB) {
            return res.status(404).send({
                message: 'Stock Item not found',
            }) 
        }

        if (qntToRemove > checkInDB.quantity) {
            return res.status(400).send({
                message: `Only ${checkInDB.quantity} ${checkInDB.unit} available in stock.`,
            }) 
        }

        checkInDB.quantity = checkInDB.quantity - qntToRemove;
        checkInDB.movements.push({
            type: 'OUT',
            quantity: qntToRemove,
        });

        await checkInDB.save();
        return res.status(200).send({
            message: "Stock removed from Inventory",
            stock: checkInDB,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to stock out item',
            error: error.message,
        });
    }
}

module.exports = { getStock, addStock, removeStock }