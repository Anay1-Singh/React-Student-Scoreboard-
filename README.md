# Student Scoreboard Application

This project is a React-based application designed to manage and display student scores. It was built using Vite for a fast development experience and uses pure CSS for its visual design.

## Features

The application provides several functional components to handle student data effectively:

- Student Overview: A tabular display shows the names and current scores of all students.
- Dynamic Updates: You can change a student's score directly within the table using the input field. The status updates in real-time.
- Pass/Fail Logic: The system automatically calculates status based on the score. A score of 40 or above is considered a pass, while anything below is marked as a fail.
- New Student Entries: A form is included to add new students by providing their name and an initial score.
- Visual Feedback: The interface uses distinct color coding to highlight passing and failing statuses.

## Technical Details

- Framework: React (Functional Components)
- Build Tool: Vite
- Styling: Pure CSS with a focus on modern, responsive design.
- State Management: React useState hook is used to manage the student list and provide immediate UI updates.

## Setup Instructions

To run this project locally on your machine, follow these steps:

1. Installation: Ensure you have Node.js installed. Open your terminal in the project root and run the command to install dependencies: npm install
2. Development Server: Start the local development server by running: npm run dev
3. Viewing the App: Once the server is running, the terminal will provide a local URL (typically http://localhost:5173). Open this link in your web browser to interact with the application.
4. Building for Production: To create a production-ready bundle, use the command: npm run build

## Project Component Structure

The app is organized into a modular component tree:
- App: The main container that holds the global state.
- Header: Displays the application title.
- AddStudentForm: Handles user input for new student records.
- StudentTable: Manages the layout for the data display.
- StudentRow: A reusable component for individual student data and logic.
