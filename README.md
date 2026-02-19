# Multi-Step Form Application

## Project Description

This project is a responsive and accessible multi-step form built using React and Vite. The application collects user registration information across multiple steps and demonstrates advanced frontend concepts such as state management, client-side routing, validation, conditional rendering, and accessibility.

---

## Features

- Multi-step form navigation
- Global state management using React Context API
- Synchronous and asynchronous validation
- Conditional field rendering
- Accessible form components (WCAG-friendly)
- Responsive design using TailwindCSS
- Mock API integration using json-server
- Unit testing using Vitest

---

## Installation & Setup

Clone repository and install dependencies:

```bash
npm install

Run development server:

npm run dev

Mock API Setup

Start json-server:

npm run mock-api


Mock API runs at:

http://localhost:3001/submissions

Running Tests

Run unit tests:

npm run test

Architecture Decisions
Frontend Framework

React + Vite was chosen for fast development and modular component architecture.

State Management

React Context API is used to avoid prop drilling and maintain global form state.

Routing

React Router is used for client-side navigation between pages and form steps.

Accessibility (A11y)

Semantic HTML structure

ARIA attributes for error messages

Keyboard navigable form

Proper labels and input associations

Responsiveness

TailwindCSS with Flexbox utilities ensures responsive layout across mobile and desktop devices.

