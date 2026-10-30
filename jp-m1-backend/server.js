require("dotenv").config();
const express = require("express");
const app =express();
const multer = require("multer");   // Allows backend to receive files
const upload = multer();            // Store the upload in memory

app.use(express.static("../jp-m1-frontend")); // Show frontend

app.post("/upload", upload.single("photo"), async function (req, res) 
// Frontend POST to upload > multer converts file > async wait for azure req
            {
                // res.json({message: "Photo Received: " +req.file.originalname}); 0ld code
                const response = await fetch(process.env.CUSTOM_VISION_URL, {       // send request to custom vision. link stored in env
                    method:"POST",
                    headers: {
                        "Content-Type":  "application/octet-stream",                
                        "Prediction-Key": process.env.CUSTOM_VISION_KEY,            // kinda like password stored in .env
                    },
                    body: req.file.buffer // multer
                });
                const data = await response.json(); // reply
                res.json({message: data.predictions[0].tagName}); // reply snet to front end
            }
        );

app.listen(3000, function () {
    console.log("Server running at http://localhost:3000");
})