const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


router.get("/", (req, res) => {
    res.render("form");
});


router.post("/add", async (req, res) => {
    try {
        await Student.create(req.body);
        res.redirect("/students");
    } catch (err) {
        res.send(err.message);
    }
});


router.get("/students", async (req, res) => {
    const students = await Student.find();
    res.render("list", { students });
});


router.get("/edit/:id", async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.render("edit", { student });
});


router.put("/update/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/students");
});


router.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/students");
});

module.exports = router;