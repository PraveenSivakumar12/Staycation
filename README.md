# 🏨 Staycation – Hotel Listing & Discovery Platform

**Staycation** is a full-stack hotel listing platform that allows users to explore, search, filter, and discover hotels based on their preferences. It provides a clean and responsive interface for browsing accommodation options, viewing hotel details, and managing hotel listings.

🌐 **Live Demo:** https://staycation-sandy.vercel.app/

📂 **GitHub Repository:** https://github.com/PraveenSivakumar12/Staycation

---

## ✨ Features

- **Hotel Listings:** Browse available hotels with images and essential details.
- **Search & Filtering:** Filter hotels based on location, city, and price range.
- **Hotel Details:** View detailed information about individual properties.
- **Add Hotels:** Add new hotel listings through a form with validation.
- **Image Upload:** Upload hotel images using Cloudinary integration.
- **Responsive UI:** User-friendly interface for different screen sizes.
- **Dynamic Data:** Retrieve and manage hotel information through backend APIs.
- **Database Integration:** Store hotel information in PostgreSQL.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Redux Toolkit
- React Router
- Formik
- Yup
- CSS

### Backend
- Node.js
- Express.js
- REST APIs
- Multer

### Database & Storage
- PostgreSQL
- Cloudinary

### Tools & Deployment
- Git & GitHub
- Vercel – Frontend Deployment
- Railway – Backend Deployment
- VS Code

## 📁 Project Structure

```text
Staycation/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── assets/
│   │   └── ...
│   └── package.json
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── ...
│   ├── package.json
│   └── ...
│
└── README.md
```

*Note: Folder names are illustrative. Adjust them if your actual project structure differs.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/PraveenSivakumar12/Staycation.git
```

```bash
cd Staycation
```

### 2. Setup Frontend

```bash
cd Frontend
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd Backend
npm install
npm run dev
```

### 4. Environment Variables

Configure the required environment variables in your backend `.env` file.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Configure the frontend API base URL according to your backend deployment.

## 🖥️ Application Workflow

1. Users access the Staycation website.
2. Hotel information is retrieved from the backend API.
3. Hotel listings are displayed dynamically.
4. Users can search and filter properties.
5. Users can view individual hotel details.
6. New hotel listings can be added with image uploads.
7. Hotel information is stored in PostgreSQL, with images hosted on Cloudinary.

## 🚀 Deployment

- **Frontend:** Deployed using Vercel.
- **Backend:** Deployed using Railway.
- **Database:** PostgreSQL.
- **Image Storage:** Cloudinary.

The project is connected to GitHub for deployment updates.

## 🎯 Project Objective

The main objective of Staycation is to develop a practical full-stack web application that demonstrates frontend development, backend API integration, database management, image uploading, state management, and deployment.

## 👨‍💻 Developer

**Praveen S V**

B.Tech – Artificial Intelligence and Data Science

- GitHub: [PraveenSivakumar12](https://github.com/PraveenSivakumar12)
- LinkedIn: [Praveen S V](https://www.linkedin.com/in/praveen1209/)

---

⭐ If you find this project interesting, consider giving it a star!

**Staycation – Discover Your Perfect Stay.**
