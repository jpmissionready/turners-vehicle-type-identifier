# Vehicle Type Identifier

Turners Car Insurance, Mission 1.

A prototype web app where a user uploads a photo of a car and gets back its vehicle type. The photo is sent to a custom image model in Azure Custom Vision, trained to recognise five types: Hatchback, Sedan, Ute, SUV and Van.

## Built with

- Front end: HTML, CSS and JavaScript
- Back end: Node.js, Express and Multer (photo upload)
- Image model: Azure Custom Vision

## Requirements

- Node.js
- An Azure Custom Vision project with a published prediction model (prediction URL and key)

## Setup

1. Clone the repository:

```
git clone https://github.com/jpmissionready/turners-vehicle-type-identifier.git
cd turners-vehicle-type-identifier
```

2. Create `jp-m1-backend/.env` with your Custom Vision details:

```
[PREDICTION_URL_NAME]=your_prediction_url
[PREDICTION_KEY_NAME]=your_prediction_key
```

Never commit this file.

3. Install and start the back end:

```
cd jp-m1-backend
npm install
node [server-file].js
```

4. Open `jp-m1-frontend/index.html` in the browser [or the address the back end prints].

## How to use

1. Click the upload button and pick a photo of a car.
2. Submit the photo.
3. The page shows the vehicle type the model predicts.

## How the model was trained

The model was trained in Azure Custom Vision with photos of each of the five vehicle types, then published so the back end can send new photos to it for a prediction.

## Credits

CloudCasts, Alan Smith: Custom Vision tutorial.
