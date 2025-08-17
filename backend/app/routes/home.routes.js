const express = require("express");
const router = express.Router();
const crudmodel = require("../models/home.model");

//fetch data ----------------------------------------------------

router.get("/", async (req, res) => {
  try {
    const user = await crudmodel.fetchdata();
    res.json(user);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;