const express = require("express");
const router = express.Router();
const { getStock, addStock, removeStock } = require("../Controllers/stockController")

router.get("/", getStock); // get all stocks
router.post("/in", addStock); // add a new stock
router.post("/:id/out", removeStock); // remove the stock

module.exports = router