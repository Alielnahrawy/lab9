const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
router.post("/", async (req, res) => {
    const course = await Course.create(req.body);

    res.status(201).json(course);
});
router.get("/", async (req, res) => {
    const courses = await Course.find();

    res.json(courses);
});

router.put("/:id", async (req, res) => {
    const course = await Course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!course) {
        return res.status(404).send("Course not found");
    }

    res.json(course);
});

router.delete("/:id", async (req, res) => {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
        return res.status(404).send("Course not found");
    }

    res.send("Course deleted successfully");
});
module.exports = router;
