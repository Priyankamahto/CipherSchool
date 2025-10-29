⚡ CipherStudio: The Next-Gen Browser IDE for React

A modern, browser-based development environment that lets you write, run, and preview React applications instantly.
Powered by React, Sandpack, Node.js, and MongoDB, CipherStudio combines simplicity with real-time performance.

🌟 Overview

CipherStudio transforms your browser into a full-featured React IDE, allowing you to create, edit, and execute code seamlessly — without leaving your browser.
With live previews, file management, and a customizable interface, it’s ideal for both learners and professionals building React apps on the fly.

🚩 Core Capabilities
🧩 Essential Features

📂 Project & File Management – Create, rename, organize, and delete files within your workspace.

💡 Live Code Editor – Integrated Sandpack editor featuring syntax highlighting and instant feedback.

🔄 Real-Time Preview – See your React application update as you type.

💾 Smart Save System – Save projects locally with both auto-save and manual save options.

🎨 Theme Switcher – Switch effortlessly between light and dark modes.

⚙️ Auto-Save Toggle – Enable or disable background saving with one click.

📱 Responsive Interface – Works smoothly on desktops and tablets.

🪟 View Layout Modes

🧱 Editor Only – Focus purely on writing code.

🪞 Split View – Code and preview side-by-side in real time.

👁️ Preview Only – Concentrate on how your app looks and behaves.

🚀 Getting Started
✅ Requirements

Node.js v14+

MongoDB (local instance or MongoDB Atlas cloud database)

⚙️ Installation Guide

Clone the Repository

git clone https://github.com/yourusername/cipherstudio.git
cd cipherstudio


Setup the Backend

cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB connection URI
npm start


Setup the Frontend

cd ../frontend
npm install
npm start


🌐 Frontend runs on http://localhost:3000

⚙️ Backend runs on http://localhost:5000

💨 Quick Launch (Development Mode)

From the root directory:

npm run dev


This uses concurrently to run both frontend (react-scripts start) and backend (nodemon server.js) together.

🧭 Usage Guide
📄 Create a New File

Click the “➕” icon in the file manager.

Enter a filename (e.g., App.js).

Start building your React component!

💾 Save Your Work

Auto-Save: Enabled by default (saves every 2 seconds of inactivity).

Manual Save: Use the “💾 Save” button in the toolbar.

🖥️ Switch View Modes

Use the toolbar icons:

🧱 Code Icon → Editor Only

⚖️ Split Icon → Split View

👁️ Eye Icon → Preview Only

🌗 Change Theme

Click the 🌞/🌙 icon in the toolbar to toggle between dark and light modes instantly.

🏗️ Project Architecture
cipherstudio/
├── frontend/                 # React-based frontend
│   ├── src/
│   │   ├── components/       # IDE, FileManager, Toolbar components
│   │   ├── services/         # API handling & helper functions
│   │   ├── App.js            # Main entry component
│   │   ├── index.js          # Root render file
│   │   └── index.css         # Global styling
│   └── public/
├── backend/                  # Node.js & Express backend
│   ├── server.js             # Main server entry
│   └── package.json
├── README.md
├── QUICKSTART.md
├── FEATURES.md
├── DEPLOYMENT.md
└── CONTRIBUTING.md

🧰 Technology Stack
🎨 Frontend

React.js – Component-based UI framework

Sandpack – Interactive code execution environment

React Icons – Clean, scalable icons

CSS3 – Modern styling with responsive layouts

⚙️ Backend

Node.js – JavaScript runtime

Express.js – Backend web framework

MongoDB – NoSQL database

Mongoose – Object Data Modeling for MongoDB

📡 API Endpoints
🪄 Projects API
➕ Create Project
POST /api/projects
Content-Type: application/json

{
  "projectId": "project-001",
  "userId": "user-123",
  "title": "My React App",
  "files": [...]
}

📥 Get Project
GET /api/projects/:projectId

✏️ Update Project
PUT /api/projects/:projectId
Content-Type: application/json

{
  "title": "Updated Project Title",
  "files": [...]
}

🗑️ Delete Project
DELETE /api/projects/:projectId

🔮 Planned Enhancements

 🔐 User authentication & access control

 👥 Real-time collaboration & sharing

 📦 GitHub integration for import/export

 📚 Snippets library for quick components

 📁 Export projects as ZIP files

 🌍 Multi-language editor support

 ⚙️ Package installation management

 🚀 One-click deployment to hosting platforms

🤝 Contributing

Contributions, ideas, and feedback are always welcome!
To contribute:

Fork the repository

Create a feature branch (git checkout -b feature/new-feature)

Commit your changes

Open a pull request 🚀

🧾 License

This project is licensed under the MIT License.
Feel free to modify and distribute under the same terms.

💖 Acknowledgments

Sandpack
 — for the interactive code editor

React
 — the foundation of the UI

CodeSandbox
 — inspiration behind live code preview

🧠 Built with Passion using React, Node.js, and MongoDB ⚛️
