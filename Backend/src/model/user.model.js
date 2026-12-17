const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },
}, {
    timestamps: true
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;