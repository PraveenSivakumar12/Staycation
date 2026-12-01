
const fs = require("fs");
const path = require("path");

async function testPost() {
  try {
    const formData = new FormData();

    formData.append("title", "Grand Palace Hotel");
    formData.append("description", "Beautiful hotel in Chennai");
    formData.append("latitude", "13.0827");
    formData.append("longitude", "80.2707");
    formData.append("price", "2500");

    const imagePath = path.join(__dirname, "text image.jpg");

    const imageBuffer = fs.readFileSync(imagePath);

    const imageBlob = new Blob([imageBuffer], {
      type: "image/png"
    });

    formData.append("image", imageBlob, "text image.jpg");

    const response = await fetch(
      "http://localhost:5000/api/hotels",
      {
        method: "POST",
        body: formData
      }
    );

    const result = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", result);

  } catch (error) {
    console.error("Test Failed:", error.message);
  }
}

testPost();
