import React, { useState, useEffect, useMemo } from 'react';
import { SandpackProvider, SandpackCodeEditor, SandpackPreview } from '@codesandbox/sandpack-react';
import FileManager from './FileManager';
import Toolbar from './Toolbar';
import api from '../services/api';
import './IDE.css';

function IDE({ theme, toggleTheme }) {
  const [files, setFiles] = useState([
    { id: '1', name: 'App.js', content: defaultAppContent, language: 'javascript' },
    { id: '2', name: 'index.js', content: defaultIndexContent, language: 'javascript' },
    { id: '3', name: 'styles.css', content: defaultCSSContent, language: 'css' }
  ]);
  const [activeFileId, setActiveFileId] = useState('1');
  const [view, setView] = useState('split'); // 'editor', 'preview', 'split'
  const [projectId, setProjectId] = useState(null);
  const [autoSave, setAutoSave] = useState(true);

  // Load project on mount
  useEffect(() => {
    const savedProjectId = localStorage.getItem('cipherstudio-project-id');
    if (savedProjectId) {
      loadProject(savedProjectId);
    }
  }, []);

  // Load project from server (for future use with backend)
  // const loadProjectFromServer = async (id) => {
  //   try {
  //     const project = await api.getProject(id);
  //     setFiles(project.files);
  //     setProjectId(project.projectId);
  //     if (project.files.length > 0) {
  //       setActiveFileId(project.files[0].id);
  //     }
  //   } catch (error) {
  //     console.log('Server project not found, loading from localStorage');
  //     loadProject(id);
  //   }
  // };

  // Auto-save functionality
  useEffect(() => {
    if (autoSave && projectId) {
      const timeoutId = setTimeout(() => {
        saveProject();
      }, 2000);
      return () => clearTimeout(timeoutId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, autoSave]);

  const activeFile = files.find(f => f.id === activeFileId);
  const handleFileSelect = (fileId) => {
    setActiveFileId(fileId);
  };

  // Note: File content changes are handled by Sandpack automatically
  // const handleFileChange = (fileId, newContent) => {
  //   setFiles(prevFiles =>
  //     prevFiles.map(file =>
  //       file.id === fileId ? { ...file, content: newContent } : file
  //     )
  //   );
  // };

  const handleCreateFile = (name = 'new-file.js') => {
    const newFile = {
      id: Date.now().toString(),
      name,
      content: `// ${name}\n`,
      language: name.endsWith('.js') || name.endsWith('.jsx') ? 'javascript' : name.endsWith('.css') ? 'css' : 'javascript'
    };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
  };

  const handleDeleteFile = (fileId) => {
    if (files.length === 1) {
      alert('Cannot delete the last file');
      return;
    }
    const newFiles = files.filter(f => f.id !== fileId);
    setFiles(newFiles);
    if (activeFileId === fileId) {
      setActiveFileId(newFiles[0].id);
    }
  };

  const handleRenameFile = (fileId, newName) => {
    setFiles(prevFiles =>
      prevFiles.map(file =>
        file.id === fileId ? { ...file, name: newName } : file
      )
    );
  };

  const saveProject = async () => {
    const currentProjectId = projectId || `project-${Date.now()}`;
    
    // Save to localStorage
    const project = {
      id: currentProjectId,
      files,
      timestamp: Date.now()
    };
    
    localStorage.setItem(`cipherstudio-project-${project.id}`, JSON.stringify(project));
    localStorage.setItem('cipherstudio-project-id', project.id);
    setProjectId(project.id);

    // Try to save to backend
    try {
      await api.updateProject(currentProjectId, {
        files,
        title: 'CipherStudio Project'
      });
    } catch (error) {
      // If update fails, try creating
      try {
        await api.createProject({
          projectId: currentProjectId,
          files,
          title: 'CipherStudio Project'
        });
      } catch (createError) {
        console.log('Backend not available, using localStorage only');
      }
    }
  };

  const loadProject = (id) => {
    const saved = localStorage.getItem(`cipherstudio-project-${id}`);
    if (saved) {
      const project = JSON.parse(saved);
      setFiles(project.files);
      setProjectId(id);
      if (project.files.length > 0) {
        setActiveFileId(project.files[0].id);
      }
    }
  };

  const createNewProject = () => {
    if (window.confirm('Create a new project? Current work will be saved.')) {
      saveProject();
      const newProjectId = `project-${Date.now()}`;
      setProjectId(newProjectId);
      setFiles([
        { id: '1', name: 'App.js', content: defaultAppContent, language: 'javascript' },
        { id: '2', name: 'index.js', content: defaultIndexContent, language: 'javascript' },
        { id: '3', name: 'styles.css', content: defaultCSSContent, language: 'css' }
      ]);
      setActiveFileId('1');
      localStorage.setItem('cipherstudio-project-id', newProjectId);
    }
  };

  // Helper functions for Sandpack
  const createSandpackFiles = (fileList) => {
    const sandpackFiles = {};
    fileList.forEach(file => {
      const path = `/${file.name}`;
      sandpackFiles[path] = {
        code: file.content,
        hidden: file.name === 'index.js' || file.name === 'package.json'
      };
    });
    
    // Ensure we have the required files for React
    if (!sandpackFiles['/index.js']) {
      sandpackFiles['/index.js'] = {
        code: defaultIndexContent,
        hidden: true
      };
    }
    
    return sandpackFiles;
  };

  const getActiveSandpackPath = (file) => {
    if (!file) return '/App.js';
    return `/${file.name}`;
  };

  const sandpackFiles = useMemo(() => createSandpackFiles(files), [files]);
  const activePath = getActiveSandpackPath(activeFile);

  return (
    <div className={`ide-container ${theme}`}>
      <Toolbar 
        theme={theme}
        toggleTheme={toggleTheme}
        onSave={saveProject}
        onCreateProject={createNewProject}
        view={view}
        setView={setView}
        autoSave={autoSave}
        setAutoSave={setAutoSave}
      />
      <div className={`ide-content ${view}`}>
        <FileManager
          files={files}
          activeFileId={activeFileId}
          onSelectFile={handleFileSelect}
          onDeleteFile={handleDeleteFile}
          onCreateFile={handleCreateFile}
          onRenameFile={handleRenameFile}
          theme={theme}
        />
        <SandpackProvider
          key={`provider-${files.map(f => f.id).join(',')}-${activePath}`}
          template="react"
          theme={theme}
          files={sandpackFiles}
          options={{
            activeFile: activePath,
            showNavigator: false
          }}
        >
          {view === 'editor' && (
            <div className="editor-section">
              <div className={`editor-header-section ${theme}`}>
                <span>{activeFile?.name || 'No file selected'}</span>
              </div>
              <SandpackCodeEditor
                showLineNumbers
                wrapContent
                closableTabs={false}
                initMode="user-visible"
              />
            </div>
          )}
          {view === 'preview' && (
            <div className="preview-section">
              <div className={`preview-header-section ${theme}`}>
                <span>Live Preview</span>
              </div>
              <SandpackPreview
                showNavigator={false}
                showRefreshButton
                showOpenInCodeSandbox={false}
              />
            </div>
          )}
          {view === 'split' && (
            <>
              <div className="editor-section">
                <div className={`editor-header-section ${theme}`}>
                  <span>{activeFile?.name || 'No file selected'}</span>
                </div>
                <SandpackCodeEditor
                  showLineNumbers
                  wrapContent
                  closableTabs={false}
                  initMode="user-visible"
                />
              </div>
              <div className="preview-section">
                <div className={`preview-header-section ${theme}`}>
                  <span>Live Preview</span>
                </div>
                <SandpackPreview
                  showNavigator={false}
                  showRefreshButton
                  showOpenInCodeSandbox={false}
                />
              </div>
            </>
          )}
        </SandpackProvider>
      </div>
    </div>
  );
}

const defaultAppContent = `import React, { useState, useEffect } from 'react';
import './styles.css';

function App() {
  const [time, setTime] = useState(new Date());
  const [todos, setTodos] = useState([
    { id: 1, text: 'Welcome to CipherStudio!', completed: false },
    { id: 2, text: 'Start coding your next project', completed: false },
    { id: 3, text: 'Enjoy the beautiful UI', completed: true }
  ]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([...todos, { 
        id: Date.now(), 
        text: newTodo.trim(), 
        completed: false 
      }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="card">
        <h1>CipherStudio IDE</h1>
        <p className="lead">Build amazing React apps with this beautiful in-browser editor</p>
        
        <div className="time-display">
          <span className="time">{time.toLocaleTimeString()}</span>
          <span className="date">{time.toLocaleDateString()}</span>
        </div>

        <div className="todo-section">
          <h3>Quick Todo List</h3>
          <form onSubmit={addTodo} className="todo-form">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new task..."
              className="todo-input"
            />
            <button type="submit" className="add-btn">Add</button>
          </form>
          
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={\`todo-item \${todo.completed ? 'completed' : ''}\`}>
                <span 
                  className="todo-text"
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </span>
                <button 
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="note">Edit this file to see live changes! 🚀</p>
      </div>
    </div>
  );
}

export default App;
`;

const defaultIndexContent = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`;

const defaultCSSContent = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --accent: #7c4dff;
  --success: #22c55e;
  --danger: #ef4444;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, sans-serif;
  background: radial-gradient(800px 500px at 10% 10%, #1a2a6c 0%, rgba(26, 42, 108, 0) 60%),
              radial-gradient(700px 500px at 90% 20%, #b21f1f 0%, rgba(178, 31, 31, 0) 55%),
              radial-gradient(600px 400px at 30% 90%, #fdbb2d 0%, rgba(253, 187, 45, 0) 60%),
              #0b0f17;
  color: #e5e7eb;
}

.app {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 40px 20px;
}

.card {
  width: 100%;
  max-width: 900px;
  padding: 40px;
  border-radius: 20px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06);
  backdrop-filter: blur(12px) saturate(120%);
  text-align: center;
}

h1 {
  font-size: 2.5rem;
  line-height: 2.8rem;
  margin-bottom: 12px;
  background: linear-gradient(90deg, #5b9dff 0%, #7c4dff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lead {
  margin: 8px 0 32px 0;
  color: #9aa3b2;
  font-size: 1.1rem;
}

.time-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin: 24px 0 32px 0;
  padding: 16px 24px;
  border-radius: 16px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.14);
}

.time {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--accent);
}

.date {
  font-size: 0.9rem;
  color: #9aa3b2;
}

.todo-section {
  margin: 32px 0;
  text-align: left;
}

.todo-section h3 {
  font-size: 1.3rem;
  margin-bottom: 20px;
  color: #e5e7eb;
  text-align: center;
}

.todo-form {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.todo-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 12px;
  background: rgba(255,255,255,0.06);
  color: #e5e7eb;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.todo-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(124, 77, 255, 0.25);
}

.todo-input::placeholder {
  color: #9aa3b2;
}

.add-btn {
  padding: 12px 20px;
  background: linear-gradient(180deg, rgba(34, 197, 94, 0.3), rgba(34, 197, 94, 0.16));
  color: white;
  border: 1px solid rgba(34, 197, 94, 0.45);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.12s ease, box-shadow 0.2s ease;
}

.add-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.25) inset, 0 6px 18px rgba(34, 197, 94, 0.2);
}

.todo-list {
  list-style: none;
  max-height: 300px;
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  margin: 8px 0;
  border-radius: 12px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  transition: all 0.2s ease;
}

.todo-item:hover {
  background: rgba(255,255,255,0.08);
  transform: translateY(-1px);
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #9aa3b2;
}

.todo-text {
  flex: 1;
  cursor: pointer;
  font-size: 14px;
  color: #e5e7eb;
}

.delete-btn {
  width: 24px;
  height: 24px;
  border: none;
  background: rgba(239, 68, 68, 0.2);
  color: var(--danger);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: rgba(239, 68, 68, 0.3);
  transform: scale(1.1);
}

.note {
  color: #9aa3b2;
  margin-top: 24px;
  font-size: 14px;
}
`;

export default IDE;

