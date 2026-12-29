# APNA BASERA – Property Listing Application

## Project Description
APNA BASERA is a simple full-stack property listing application.
Users can add property details, view available properties and send
enquiries about a property.

## Objectives
- Build a frontend using HTML, CSS and JavaScript.
- Create REST API endpoints using Node.js and Express.js.
- Connect the application to MongoDB.
- Store and retrieve property and enquiry data.
- Maintain a clean project structure and upload the source code to GitHub.

## Technologies Used
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- Database library: Mongoose
- Version control: Git and GitHub

## Project Structure
See the folder tree included in this project.

## Dependencies
- express
- mongoose
- cors
- dotenv

## Installation
1. Install Node.js and MongoDB.
2. Clone or download this repository.
3. Open a terminal in the backend folder.
4. Run: npm install
5. Create a .env file by copying .env.example.
6. Set MONGO_URI and PORT in the .env file.

## Environment Variables
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/apna_basera

## Execution
1. Make sure the MongoDB service is running.
2. In the backend folder, run: npm start
3. Open frontend/index.html using VS Code Live Server.
4. Use the form to add properties, display listings and submit enquiries.

## API Endpoints
- GET /api/properties – Retrieve all properties.
- POST /api/properties – Add a property.
- GET /api/properties/:id – Retrieve a property by ID.
- GET /api/enquiries – Retrieve all enquiries.
- POST /api/enquiries – Submit an enquiry.

## Notes
Do not upload node_modules or the real .env file to GitHub.
The .env.example file contains only placeholder/local configuration.
