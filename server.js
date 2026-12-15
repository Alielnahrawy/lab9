const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const courseRouter = require("./routes/courseRouter");

app.use("/courses", courseRouter);

mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log(error);
    });
