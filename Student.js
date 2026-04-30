const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /.+\@.+\..+/
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    gender: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/
    },
    dob: {
        type: Date,
        required: true
    },
    address: {
        type: String,
        required: true,
        minlength: 10
    }
});

module.exports = mongoose.model("Student", studentSchema);