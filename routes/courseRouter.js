const express = require("express");
const router = express.Router();

const Course = require("../models/Course");

// CREATE - Add a new course
router.post("/", async (req, res) => {
    try {
        const course = await Course.create(req.body);

        res.status(201).json(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// READ - Get all courses
router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();

        res.json(courses);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// READ - Get one course by ID
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).send("Course not found");
        }

        res.json(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// UPDATE - Edit a course
router.put("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!course) {
            return res.status(404).send("Course not found");
        }

        res.json(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// DELETE - Delete a course
router.delete("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).send("Course not found");
        }

        res.send("Course deleted successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
});

module.exports = router;
