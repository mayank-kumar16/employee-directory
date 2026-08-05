# Employee Directory

A modern Employee Management System built with React that demonstrates CRUD operations, React Router, REST APIs, and a clean project architecture.

---

## Preview

Employee Directory allows users to:

- View all employees
- View employee details
- Add new employees
- Edit existing employees
- Delete employees
- View dashboard statistics
- Navigate using React Router

---

## Features

- Dashboard with employee statistics
- Department-wise employee overview
- Employee listing
- Employee details page
- Add Employee
- Edit Employee
- Delete Employee
- Responsive layout
- Loading state
- Error handling
- REST API integration using JSON Server

---

## Tech Stack

- React
- React Router DOM
- JavaScript (ES6+)
- Fetch API
- JSON Server
- Tailwind CSS

---

## Project Structure

```text
src/
│
├── components/
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   └── Loader.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Employees.jsx
│   ├── EmployeeDetails.jsx
│   ├── AddEmployee.jsx
│   ├── EditEmployee.jsx
│   └── NotFound.jsx
│
├── routes/
│   └── router.jsx
│
├── services/
│   └── employeeService.js
│
├── App.jsx
└── index.js
```

---

## REST APIs Used

| Method | Endpoint         | Description          |
| ------ | ---------------- | -------------------- |
| GET    | `/employees`     | Fetch all employees  |
| GET    | `/employees/:id` | Fetch employee by ID |
| POST   | `/employees`     | Create employee      |
| PUT    | `/employees/:id` | Update employee      |
| DELETE | `/employees/:id` | Delete employee      |

---

## Getting Started

### Clone the repository

```bash
git clone <your-repository-url>
```

### Install dependencies

```bash
npm install
```

### Start React application

```bash
npm start
```

### Start JSON Server

```bash
npm run server
```

The backend will run at:

```
http://localhost:3001
```

The React application will run at:

```
http://localhost:3000
```

---

## What I Learned

During this project I implemented and practiced:

- React Router
- Layout Routes
- Nested Routes
- Dynamic Routes
- Route Parameters (`useParams`)
- Programmatic Navigation (`useNavigate`)
- CRUD Operations
- REST APIs
- JSON Server
- Service Layer Architecture
- Controlled Forms
- React Hooks
- Loading & Error Handling
- Derived State
- Component Composition
- Project Folder Structure

---

## Future Improvements

- Search Employees
- Filter by Department
- Pagination
- Authentication
- Form Validation
- Toast Notifications
- Reusable Employee Form Component

---

## License

This project is created for learning purposes and portfolio demonstration.
