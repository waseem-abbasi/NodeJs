const express = require("express");
const router = express.Router();
const crudmodel = require("../models/signup.model");
// const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");




const JWT_SECRET = "mySuperSecretKey";
const JWT_EXPIRES_IN = "1h"; 

// const pool = require("../models/db.js");
// GET /user
// router.get("/", (req, res) => {
//   res.send({ success: true, message: "Welcome to User API" });
// });

//password check------------------------------------------
router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body; 

    console.log("Login attempt:", email, password);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user by email
    const user = await crudmodel.findByEmail(email,password);
    console.log("user is ", user);

    if (!user) {
      return res.status(404).json({
        success: false,
        redirect: "/signup",
        message: "User not found, please signup",
      });
    }
    console.log("password"+password)
    console.log("user password"+user.password);
    // Compare passwords

      console.log("password is"+password)

    // const isMatch = await bcrypt.compare(password, user.password);
    // console.log("Password match:", isMatch);

    // if (!isMatch) {
    //   return res.status(401).json({
    //     success: false,
    //     message: "Invalid credentials",
    //   });
    // }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      success: true,
      redirect: "/home",
      message: "Login successful",
      token,
      user: { ...user, password: undefined },
    });

  } catch (err) {
    console.error("Error in login route:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// POST /user - Create user--------------------------
router.post("/signup", async (req, res) => {
  try {
    const { firstname, lastname, email, password } = req.body;
    if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { firstname, lastname, email, password};
    console.log(`new user is ${newUser}`);

    const response = await crudmodel.create(newUser);

    console.log(`response is ${response}`);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { ...response, password: undefined },
    });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// PUT /user/:id - Update user
router.put("/:id", async (req, res) => {
  try {
    const { firstname, lastname, email, password } = req.body;
    const { id } = req.params;
    if (!firstname && !lastname && !email && !password) {
        return res.status(400).json({ success: false, message: "No fields to update" });
    }
    
    let updatedUser = { firstname, lastname, email,password };
    
    // if (password) {
    //     updatedUser.password = await bcrypt.hash(password, 10);
    // }
    
    const response = await crudmodel.update(id, updatedUser);
    console.log(response)

    // if (!response) {
    //   return res.status(404).json({ success: false, message: "User not found" });
    // }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: { ...response, password: undefined },
    });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// DELETE /user/:id
router.delete("/:id", async (req, res) => {
  res.send(`Delete user with id ${req.params.id}`);
});





module.exports = router;
