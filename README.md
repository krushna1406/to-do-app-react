# React Todo App

A simple React + Vite to-do app with Tailwind CSS styling and localStorage persistence.

## How it works

- The app lets you add new todos using the input field and `Add` button.
- Each todo item can be marked complete with the checkbox.
- Completed todos are visually styled and cannot be edited until unchecked.
- You can edit a todo inline by clicking `Edit`, modifying the text, and then clicking `Save`.
- You can delete any todo using the `Delete` button.
- Todos are saved to `localStorage`, so they persist after page reloads.
- The app uses React state and a simple context provider to share todo actions between components.

## Project structure

- `src/App.jsx` - main app component and todo state management.
- `src/components/TodoForm.jsx` - form for creating new todos.
- `src/components/TodoItem.jsx` - todo card with complete, edit, and delete actions.
- `src/contexts/todoContext.js` - React context for todo state and action hooks.

## Run locally

1. Open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal, typically:

   ```bash
   http://localhost:5173
   ```

## Available scripts

- `npm run dev` - start the Vite development server.
- `npm run build` - create a production build.
- `npm run preview` - preview the production build locally.
- `npm run lint` - run ESLint on the codebase.