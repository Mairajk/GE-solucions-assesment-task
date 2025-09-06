# Role Management App

A React-based role management UI for selecting modules, submodules, and permissions, with API integration, context-driven state, and toast notifications.

## Features

- Select modules and submodules
- Assign permissions via checkboxes
- Fetch and update role data from API
- Toast notifications for form submission
- Context API for global state management
- Material-UI and Tailwind CSS for UI
- Debounced input for role name

## Getting Started

### Prerequisites

- **Node.js LTS (Current)**
  - This project is tested and recommended with the latest Node.js LTS version (e.g., Node.js v22.18.0 as of 2025).
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd my-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

## Project Structure

```
my-app/
├── public/
├── src/
│   ├── components/
│   ├── contexts/role/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
├── package.json
├── vite.config.js
├── README.md
└── ...
```

## Tech Stack

- React
- Vite
- Material-UI
- Tailwind CSS
- react-toastify
- use-debounce

## API Endpoints Used

- Fetch role: `https://api.test.helpinglab.com/api/role/fetchtestrole?roleName=...`
- Add role: `https://api.test.helpinglab.com/api/Role/addtestrole`
- Modify role: `https://api.test.helpinglab.com/api/Role/modifytestrole/:roleName`

## Notes

- Make sure you are using the **current Node.js LTS version** for best compatibility.
- All major logic is documented in the codebase with explanatory comments.

## License

MIT
