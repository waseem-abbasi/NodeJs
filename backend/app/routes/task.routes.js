const express = require("express");
const router = express.Router();
const crudmodel = require("../models/task.model");


const authenticateToken = require("../middleware/middleware.tasks.js");

// const bcrypt = require("bcryptjs");

// const pool = require("../models/db.js");
// GET /user
// router.get("/", (req, res) => {
//   res.send({ success: true, message: "Welcome to User API" });
// });




//create tasks-----------------------------

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { name, task } = req.body;

    if (!name || !task) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

   
    const newTask = { name, task, createdBy: req.user.email }; 

    console.log("nestasks is =======>",newTask)
    

    const response = await crudmodel.createtask(newTask);

    console.log("new task is "+response)
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: response,
    });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// Update task by ID
router.put("/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { name, task } = req.body;

  try {
    // Token ke user ka email add kar do
    const updatedTaskData = { 
      name, 
      task, 
      updatedBy: req.user.email // track karne ke liye
    };

    console.log("Updated task data:", updatedTaskData);

    const updatedTask = await crudmodel.updatetask(id, updatedTaskData);

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.json({ success: true, message: "Task updated successfully", data: updatedTask });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});



// Delete task by ID
router.delete("/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;

  console.log("id is"+id)
  try {
    const deletedTask = await crudmodel.deletetask(id);

      console.log("delete task is"+deletedTask)

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask,
    });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});



//fetch users details -------------------------------

router.get("/",authenticateToken, async (req, res) => {
    try {
        const task = await crudmodel.getAll();
        res.json(task);
    } catch (err) {
        res.status(500).json({ error: "Server error: " + err.message });
    }
});


module.exports = router;
