const express = require("express");
const app =express();
const multer = require("multer"); // Allows backend to receive files
const upload = multer();  // Store the upload in memory

app.use(express.static("../jp-m1-frontend"));

app.post("/upload", upload.single("photo"), function (req, res) 
            {
                res.json({message: "Photo Received: " +req.file.originalname});
            }
        );

app.listen(3000, function () {
    console.log("Server running at http://localhost:3000");
})