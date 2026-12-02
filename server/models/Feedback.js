const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, "Name: is required"], trim: true, maxlength: 80 },
        role: { type: String, required: [true, "Please choose student or parent"], enum: ["Student", "Parent"] },
        studentClass: { type: String, required: [true, "Please choose a class"], enum: ["6", "7", "8", "9", "10", "11", "12"] },
        rating: { type: Number, required: [true, "Rating is required"], min: 1, max: 5},
        message: { type: String, required: [true, "Feedback is required"], trim: true, minlength: 10, maxlength: 1000},
        canPublish: { type: Boolean, default: false },
    },
    {timestamp: true}
);

module.exports = mongoose.model("Feedback", feedbackSchema);