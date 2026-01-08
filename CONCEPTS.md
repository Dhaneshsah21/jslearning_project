# JavaScript Concepts Map - Zenith Dashboard

This project is designed to teach core JavaScript concepts by mapping them to real-world features.

| JS Concept | Feature in App | File Location |
|------------|----------------|---------------|
| **Variables & Conditions** | Login Validation | `src/pages/auth/Login.jsx` |
| **Functions** | Calculator Logic | `src/pages/finance/Finance.jsx` |
| **Loops & Arrays** | Attendance & Marks List | `src/pages/academics/Academics.jsx` |
| **Arrays (CRUD)** | Todo List (Add/Remove) | `src/pages/tasks/TaskPlanner.jsx` |
| **Objects** | Student Profile | `src/pages/profile/Profile.jsx` |
| **DOM Manipulation** | Dynamic UI Updates | *Handled via React Components everywhere* |
| **Events** | Button Clicks, Form Submit | `src/components/ui/Button.jsx`, `Login.jsx` |
| **ES6+ Syntax** | Arrow Functions, Spread, Destructuring | Used throughout the codebase |
| **Async/Await** | API Data Viewer (Quotes) | `src/pages/library/ApiExplorer.jsx` |
| **LocalStorage** | Persist Login & Tasks | `src/contexts/AuthContext.jsx`, `TaskPlanner.jsx` |

## Learning Guide
1. **Start with `Login.jsx`**: See how `useState` (Variables) and `if` (Conditions) handle user input.
2. **Explore `Profile.jsx`**: Understand how **Objects** store user data.
3. **Check `Academics.jsx`**: See how **Arrays** and **Loops** (`map`) render lists of data.
4. **Try `ApiExplorer.jsx`**: Learn how **Async/Await** fetches data from the internet.
