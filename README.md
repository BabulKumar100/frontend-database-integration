# Frontend-Database Integration

A complete full-stack **User Registration System** built with **React, Node.js, Express.js, and MySQL**.

This project demonstrates how a React frontend can communicate with a Node.js/Express backend through a REST API and store user data in a MySQL database.

## 📌 Project Overview

The application provides a simple user registration form where users can enter their name and email. The submitted data is sent to the backend API and stored persistently in the MySQL database.

- **Frontend:** React.js with Vite
- **Backend:** Node.js and Express.js
- **Database:** MySQL 8.0
- **API:** RESTful API
- **Communication:** HTTP requests with CORS enabled

## ✨ Features

- User registration form with name and email fields
- Real-time form validation
- RESTful API endpoint for submitting user data
- MySQL database integration
- CORS support for frontend-backend communication
- Success and error messages after form submission
- Persistent data storage in MySQL
- Simple full-stack project structure

## 🛠️ Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** v14 or higher
- **MySQL** 8.0 or higher
- **npm** or **Yarn**
- **Git** (optional, for cloning the repository)

Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/BabulKumar100/frontend-database-integration.git
cd frontend-database-integration
```

### 2. Set Up the Backend

Navigate to the backend directory and install the required dependencies:

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mydatabase
```

Replace `your_mysql_password` with your local MySQL password.

**Important:** Never commit your `.env` file to GitHub. Add `.env` to your `.gitignore` file to keep your database credentials secure.

### 4. Set Up the MySQL Database

Open MySQL Command Line Client or MySQL Workbench and run:

```sql
CREATE DATABASE mydatabase;

USE mydatabase;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL
);
```

### 5. Set Up the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

## ▶️ Running the Project

You need to run both the backend and frontend servers.

### Step 1: Start the Backend

From the backend directory:

```bash
cd backend
node server.js
```

The backend server will start at:

```
http://localhost:3000
```

### Step 2: Start the Frontend

Open a new terminal and run:

```bash
cd frontend
npm run dev
```

The frontend will usually be available at:

```
http://localhost:5173
```

## 💻 Usage

1. Open http://localhost:5173 in your browser.
2. Enter your name and email address in the registration form.
3. Click the **Submit Data** button.
4. A success or error message will be displayed based on the result.
5. To verify that the data was stored successfully, run the following SQL query:

```sql
USE mydatabase;
SELECT * FROM users;
```

## 📁 Project Structure

```
frontend-database-integration/
│
├── backend/
│   ├── server.js          # Express server and API endpoints
│   ├── db.js              # MySQL database connection
│   ├── .env               # Environment variables (not committed)
│   └── package.json       # Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   └── script.js      # Form handling logic
│   └── package.json       # Frontend dependencies
│
├── .gitignore             # Git ignored files
└── README.md              # Project documentation
```

## 🔗 API Endpoint

### POST /api/add-user

Adds a new user to the MySQL database.

**Request Body:**
```json
{
  "name": "User Name",
  "email": "user@example.com"
}
```

**Example Response:**
```json
{
  "success": true,
  "message": "Data successfully added!",
  "insertedId": 1
}
```

## 🔧 Troubleshooting

### Backend Server Not Starting

- Make sure MySQL is running.
- Check that the database credentials in `.env` are correct.
- Make sure port 3000 is not already being used.
- Check the terminal for Node.js or Express errors.

### Frontend Not Connecting to Backend

- Make sure the backend server is running.
- Verify that the API URL is correct.
- Make sure CORS is properly configured.
- Check the browser's Developer Tools console for errors.

### Database Connection Error

- Make sure the MySQL service is running.
- Verify your MySQL username and password.
- Confirm that the `mydatabase` database exists.
- Check the database configuration in `.env`.

## 🧰 Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend UI |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | Backend framework and REST API |
| MySQL 8.0 | Database |
| npm | Package management |
| CORS | Frontend-backend communication |

## 🔮 Future Enhancements

- Add user authentication and authorization
- Add update and delete functionality
- Display registered users
- Add search and filtering
- Improve email validation
- Add better error handling
- Improve responsive design
- Add loading states and improved UI feedback

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Babul Kumar**

GitHub: [@BabulKumar100](https://github.com/BabulKumar100)

## 🤝 Support

If you encounter any issues or have suggestions for improvement, feel free to open an Issue in this repository.
