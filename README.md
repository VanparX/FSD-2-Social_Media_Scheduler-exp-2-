# Name: Pardhasaradhi

**UID:** 24BCF10009
**Section:** 24BCF1-A

# Social Media Scheduler Experiment

This project is a React + Vite experiment that demonstrates how to build a social media scheduling application using Redux Toolkit for centralized state management.

## What this experiment shows

The application allows a user to:

* Create and manage social media posts.
* Select one or more social media platforms for publishing.
* Schedule posts for a future date and time.
* View all scheduled posts in a centralized list.
* Edit or delete scheduled posts.
* Maintain application state using Redux Toolkit.

This experiment demonstrates the following React and Redux concepts:

* React functional components
* State management using Redux Toolkit
* Global state sharing with React Redux
* Redux slices and reducers
* Form handling
* Conditional rendering
* Component-based architecture
* Scheduling and managing posts
* Basic user interface design with React

## Procedure

1. Start the application locally.
2. Create a new social media post.
3. Select one or more target platforms.
4. Choose a scheduling date and time.
5. Save the scheduled post.
6. View the scheduled posts list.
7. Edit or delete existing scheduled posts.
8. Observe how Redux updates the application state across all components.

## Project Setup

Install the project dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local development URL displayed in the terminal using your web browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```text
src
├── app
│   └── store.js
├── App.jsx
├── components
├── features
│   ├── posts
│   │   └── postsSlice.js
│   └── platforms
│       └── platformsSlice.js
├── index.css
├── main.jsx
└── services
    └── api.js
```

## Technologies Used

* React.js
* Redux Toolkit
* React Redux
* Vite
* JavaScript (ES6)
* HTML5
* CSS3

## Conclusion

This experiment demonstrates the implementation of a basic Social Media Scheduler using React and Redux Toolkit. It showcases centralized state management, component-based architecture, form handling, scheduling functionality, and efficient data sharing across multiple components using a Redux store.
