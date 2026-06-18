# UniBackend

A robust REST API for university enrollment and academic management. Built with Node.js and Express, it provides comprehensive endpoints for managing students, courses, departments, lecturers, majors, and administrative functions.

## Features

- Student enrollment and status management
- Course and department management
- Lecturer and major administration
- Teaching assignments and enrollments
- Admin user management
- Service-controller-model architecture for clean separation of concerns

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Language**: JavaScript (CommonJS)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL (running locally or remote connection)

### Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Configure your database in `config/db.js`

3. Start the server:
```bash
npm start
```

The API will be available at `http://localhost:3000/api`

## API Documentation

## Students

### Create Student

```http
POST /api/students
```

```json
{
  "FirstName": "Ama",
  "LastName": "Mensah",
  "DateOfBirth": "2002-05-12",
  "Email": "ama.mensah@example.com",
  "EnrollmentDate": "2024-09-01",
  "MajorID": 1,
  "Status": "Active",
  "IsActive": true
}
```

### Get All Students

```http
GET /api/students
```

### Update Student Status

```http
PUT /api/students/:StudentID/status
```

Example:

```http
PUT /api/students/1/status
```

```json
{
  "MajorID": 1,
  "Status": "Graduated"
}
```

### Delete Student

```http
DELETE /api/students/:StudentID
```

Example:

```http
DELETE /api/students/1
```

## Departments

### Create Department

```http
POST /api/departments
```

```json
{
  "DeptName": "Computer Science",
  "Building": "Science Block",
  "Budget": 50000
}
```

### Get All Departments

```http
GET /api/departments
```

### Update Department

```http
PUT /api/departments/:DeptID
```

Example:

```http
PUT /api/departments/1
```

```json
{
  "DeptName": "Computer Science",
  "Building": "Engineering Block",
  "Budget": 75000
}
```

### Delete Department

```http
DELETE /api/departments/:DeptID
```

Example:

```http
DELETE /api/departments/1
```

## Majors

### Create Major

```http
POST /api/majors
```

```json
{
  "MajorName": "Software Engineering",
  "Description": "Software design, development, and testing",
  "DeptID": 1
}
```

### Get Majors By Department

```http
GET /api/majors/dept/:DeptID
```

Example:

```http
GET /api/majors/dept/1
```

### Update Major

```http
PUT /api/majors/:MajorID
```

Example:

```http
PUT /api/majors/1
```

```json
{
  "MajorName": "Information Systems",
  "Description": "Business systems and software applications",
  "DeptID": 1
}
```

### Delete Major

```http
DELETE /api/majors/:MajorID
```

Example:

```http
DELETE /api/majors/1
```

## Courses

### Create Course

```http
POST /api/courses
```

```json
{
  "CourseCode": "CS101",
  "CourseName": "Introduction to Programming",
  "Credits": 3,
  "MajorID": 1
}
```

### Get Courses By Major

```http
GET /api/courses/major/:MajorID
```

Example:

```http
GET /api/courses/major/1
```

### Update Course

```http
PUT /api/courses/:CourseID
```

Example:

```http
PUT /api/courses/1
```

```json
{
  "CourseCode": "CS102",
  "CourseName": "Data Structures",
  "Credits": 4,
  "MajorID": 1
}
```

### Delete Course

```http
DELETE /api/courses/:CourseID
```

Example:

```http
DELETE /api/courses/1
```

## Lecturers

### Create Lecturer

```http
POST /api/lecturers
```

```json
{
  "FirstName": "Kwame",
  "LastName": "Boateng",
  "Email": "kwame.boateng@example.com",
  "HireDate": "2023-01-15",
  "DeptID": 1
}
```

### Get Lecturers By Department

```http
GET /api/lecturers/dept/:DeptID
```

Example:

```http
GET /api/lecturers/dept/1
```

### Assign Lecturer To Course

```http
POST /api/lecturers/assign
```

```json
{
  "lecturerId": 1,
  "courseId": 1
}
```

### Update Lecturer Department

```http
PUT /api/lecturers/:lecturerId/department
```

Example:

```http
PUT /api/lecturers/1/department
```

```json
{
  "DeptID": 2
}
```

### Delete Lecturer

```http
DELETE /api/lecturers/:lecturerId
```

Example:

```http
DELETE /api/lecturers/1
```

## Admins

### Create Admin

```http
POST /api/admins
```

```json
{
  "FirstName": "Admin",
  "LastName": "User",
  "Email": "admin@example.com",
  "Password": "password123",
  "AccessLevel": "Super"
}
```

### Get All Admins

```http
GET /api/admins
```

### Update Admin Access Level

```http
PUT /api/admins/:AdminID/access
```

Example:

```http
PUT /api/admins/1/access
```

```json
{
  "AccessLevel": "Standard"
}
```

### Delete Admin

```http
DELETE /api/admins/:AdminID
```

Example:

```http
DELETE /api/admins/1
```

## Suggested Test Order

1. Create a department.
2. Create a major using that `DeptID`.
3. Create a course using that `MajorID`.
4. Create a student using that `MajorID`.
5. Create a lecturer using that `DeptID`.
6. Assign the lecturer to the course.
