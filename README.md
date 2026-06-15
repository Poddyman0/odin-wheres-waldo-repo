# Where’s Waldo (Photo Tagging App)

## Overview

For this project, I built a full-stack photo tagging application inspired by the classic “Where’s Waldo?” puzzle. The goal of the app is to allow users to search for hidden characters within a large image by clicking on specific areas, selecting the character they believe is located there, and receiving immediate feedback from the system.

This project was one of the most complex I worked on, as it required me to combine backend logic, frontend interactivity, coordinate mapping, and real-time game state tracking. It also introduced challenges around image scaling, coordinate normalization, and secure score tracking.

The final result is an interactive game where users must locate all hidden characters as quickly as possible, with their completion time recorded and displayed as a score.

---

## Project Goals

The main objectives of this project were to:

* Build a full-stack interactive web application.
* Allow users to identify characters within an image by clicking on specific coordinates.
* Validate user selections against backend-stored character positions.
* Provide real-time visual feedback on correct and incorrect guesses.
* Track completion time securely on the server.
* Store and display user scores.
* Handle coordinate normalization across different screen sizes.

---

## Technologies Used

### Backend

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* Express Session
* bcrypt (for user/session security where applicable)

### Frontend

* HTML5
* CSS3
* JavaScript
* EJS (templating engine)

### Development Tools

* Git
* GitHub

---

## Core Gameplay Loop

The application revolves around a simple but precise interaction loop:

1. The user loads a game image.
2. A timer begins automatically.
3. The user clicks anywhere on the image.
4. A targeting box appears at the clicked location.
5. The user selects a character from a dropdown list.
6. The selection is sent to the backend for validation.
7. The system checks whether the selected character exists at the clicked coordinates.
8. Feedback is returned (correct or incorrect).
9. If correct, a marker is placed on the image.
10. The process repeats until all characters are found.
11. The final time is recorded and displayed.

---

## Image and Coordinate System

One of the most important parts of this project was correctly mapping image coordinates.

### Character Position Storage

Before gameplay begins, I manually determined the pixel positions of each hidden character within the image and stored them in the database. Each character record includes:

* Character name
* X coordinate
* Y coordinate
* Associated image ID

---

### Coordinate Normalization

Because users may play on different screen sizes, raw pixel values cannot be reliably used.

To solve this, I normalized coordinates by converting click positions into relative values based on the image dimensions. This ensured that:

* Click detection works across all screen sizes.
* Validation remains consistent regardless of resolution or zoom level.
* Character positions scale correctly with the image.

---

## Targeting System

The targeting system is the core interaction mechanism of the application.

### Click Detection

When a user clicks on the image:

* The click position is captured.
* A targeting box is rendered at that position.
* The box is positioned relative to the image container.

---

### Dropdown Character Selection

Inside the targeting box, the user is presented with a list of possible characters.

The user selects a character, which triggers a validation request to the backend.

---

### Validation Logic

When a selection is submitted:

1. The frontend sends normalized coordinates and selected character name to the backend.
2. The backend checks whether the coordinates fall within the stored bounds for that character.
3. The result is returned to the frontend.

If correct:

* A permanent marker is placed on the image.

If incorrect:

* An error message is displayed.
* The targeting box is removed.

---

## Backend Validation System

The backend is responsible for verifying user guesses.

### Responsibilities

* Receive click coordinates and character selection.
* Compare against stored character positions.
* Determine correctness.
* Return validation response.

This ensures that the game logic cannot be bypassed from the frontend.

---

## Timer System

A key part of the gameplay is tracking how quickly the user completes the challenge.

### Timer Start

The timer begins as soon as the image is loaded and the game starts.

---

### Server-Side Tracking

To ensure fairness and prevent score manipulation, timing is primarily handled on the server side.

The server:

* Records game start time.
* Records completion time.
* Calculates total duration.

This prevents users from modifying client-side time values.

---

### Completion Detection

When all characters are successfully found:

* The game ends.
* The timer stops.
* The final score is calculated.

---

## Score Submission

After completing the game, the user is prompted to enter their name.

The system then:

* Stores the username.
* Stores the completion time.
* Adds the result to a leaderboard or high score table.

This allows users to compare performance across attempts.

---

## User Interface

The UI was designed to be simple and interactive, focusing on clarity during gameplay.

### Main Components

* Large game image
* Click-based interaction system
* Targeting dropdown menu
* Character markers
* Timer display
* Completion popup
* Score submission form

---

## Game Flow

1. User selects or loads a game image.
2. Timer starts automatically.
3. User searches for hidden characters.
4. Clicking the image opens the targeting system.
5. User selects a character to validate.
6. Backend confirms correctness.
7. Markers are placed for correct answers.
8. Game continues until all characters are found.
9. Final time is displayed.
10. User submits name for leaderboard entry.

---

## Data Model

The database structure is designed to support multiple game images and character sets.

### Image Model

Each image contains:

* Image URL or reference
* Associated characters
* Game metadata

---

### Character Model

Each character includes:

* Name
* X coordinate
* Y coordinate
* Associated image ID

---

### Score Model

Each completed game stores:

* Player name
* Completion time
* Image ID
* Timestamp

---

## Challenges

One of the biggest challenges in this project was handling coordinate mapping across different screen sizes. Ensuring that clicks correctly corresponded to stored character positions required careful normalization logic.

Another challenge was balancing frontend interactivity with backend validation. The targeting system needed to feel instant and responsive while still relying on server-side confirmation for accuracy.

Implementing server-side timing also required careful planning to ensure that users could not manipulate their scores.

Finally, managing game state transitions—such as tracking found characters, updating markers, and detecting completion—required a well-structured flow between frontend and backend.

---

## Key Skills Demonstrated

* Full-Stack Web Development
* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* RESTful API Design
* Coordinate Mapping and Normalization
* Server-Side Game Logic
* Session Management
* Frontend Event Handling
* State Management
* Database Design
* UI/UX Interaction Design
* Git & GitHub

---

## Outcome

This project allowed me to build a fully interactive and dynamic photo tagging game that combines backend validation, frontend interactivity, and precise coordinate handling. By implementing a secure scoring system and solving the challenges of responsive coordinate mapping, I gained valuable experience working on applications that require tight integration between frontend behavior and backend logic.

The final application delivers a smooth and engaging gameplay experience where users can test their observation skills and compete for the fastest completion times.
