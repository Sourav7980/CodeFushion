var express = require('express');
var router = express.Router();
var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
var userModel = require("../models/userModels");
var projectModel = require("../models/projectModels");

const secret = process.env.JWT_SECRET || "defaultSecret";

// SIGN UP
router.post("/signUp", async (req, res) => {
  try {
    let { username, name, email, password } = req.body;

    let existingUser = await userModel.findOne({
      $or: [{ email }, { username }]
    });
    if (existingUser) {
      return res.json({ success: false, message: "Email or username already exists" });
    }

    let hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      username,
      name,
      email,
      password: hash
    });

    return res.json({ success: true, message: "User created successfully", userId: newUser._id });

  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body;
    let user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User not found!" });
    }

    let isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      let token = jwt.sign(
        { email: user.email, userId: user._id },
        secret,
        { expiresIn: "7d" }
      );
      return res.json({
        success: true,
        message: "User logged in successfully",
        token,
        userId: user._id
      });
    } else {
      return res.json({ success: false, message: "Invalid email or password" });
    }

  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Server error" });
  }
});

// GET USER DETAILS
router.post("/getUserDetails", async (req, res) => {
  let { userId } = req.body;
  let user = await userModel.findOne({ _id: userId });
  if (user) {
    return res.json({ success: true, message: "User details fetched successfully", user: user });
  } else {
    return res.json({ success: false, message: "User not found" });
  }
});

// CREATE PROJECT
router.post("/createProject", async (req, res) => {
  let { userId, title } = req.body;
  let user = await userModel.findOne({ _id: userId });
  if (user) {
    let project = await projectModel.create({
      title: title,
      createdBy: userId
    });

    return res.json({ success: true, message: "Project created successfully", projectId: project._id });
  }
  else {
    return res.json({ success: false, message: "User not found!" });
  }
});

// GET PROJECTS
router.post("/getProjects", async (req, res) => {
  let { userId } = req.body;
  let user = await userModel.findOne({ _id: userId });
  if (user) {
    let projects = await projectModel.find({ createdBy: userId });
    return res.json({ success: true, message: "Projects fetched successfully", projects: projects });
  }
  else {
    return res.json({ success: false, message: "User not found!" });
  }
});

// DELETE PROJECT
router.post("/deleteProject", async (req, res) => {
  let { userId, projId } = req.body;
  let user = await userModel.findOne({ _id: userId });
  if (user) {
    let project = await projectModel.findOneAndDelete({ _id: projId });
    if (project) {
      return res.json({ success: true, message: "Project deleted successfully" });
    } else {
      return res.json({ success: false, message: "Project not found!" });
    }
  }
  else {
    return res.json({ success: false, message: "User not found!" });
  }
});

// GET PROJECT
router.post("/getProject", async (req, res) => {
  let { userId, projId } = req.body;
  let user = await userModel.findOne({ _id: userId });
  if (user) {
    let project = await projectModel.findOne({ _id: projId });
    return res.json({ success: true, message: "Project fetched successfully", project: project });
  }
  else {
    return res.json({ success: false, message: "User not found!" });
  }
});

// UPDATE PROJECT (✅ now saves Python code too)
router.post("/updateProject", async (req, res) => {
  let { userId, htmlCode, cssCode, jsCode, pythonCode, projId } = req.body;
  let user = await userModel.findOne({ _id: userId });

  if (user) {
    let project = await projectModel.findOneAndUpdate(
      { _id: projId },
      { htmlCode, cssCode, jsCode, pythonCode },  // ✅ added pythonCode
      { new: true }
    );

    if (project) {
      return res.json({ success: true, message: "Project updated successfully" });
    } else {
      return res.json({ success: false, message: "Project not found!" });
    }
  } else {
    return res.json({ success: false, message: "User not found!" });
  }
});

module.exports = router;
