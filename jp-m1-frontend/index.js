// Grab parts from HTML that are needed
const photoUpload = document.getElementById("photoUpload");
const identifyButton = document.getElementById("identifyButton");
const result = document.getElementById("result");

// When Identify button is clicked
identifyButton.addEventListener("click", async function () {
    // Assign to uploaded photo
    const photo = photoUpload.files[0];
    // If no image was uploaded
    if (!photo) {
        result.textContent = "Choose an Image first.";
        return;
    }

    // Put image in a form to send to backend
    // Need to convert to form as were using Multer as apparently used by everyone
    const photoData = new FormData();
    photoData.append ("photo", photo);

    // Send the image to the backend then wait for response
    const response = await fetch("/upload", {method: "POST", body: photoData });

    // Receive response
    const data = await response.json();
    result.textContent = data.message;
})