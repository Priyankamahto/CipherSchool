import React from 'react';
import { FiCode, FiEye, FiColumns, FiMoon, FiSun, FiSave, FiFilePlus, FiPower, FiX } from 'react-icons/fi';
import './Toolbar.css';

function Toolbar({ theme, toggleTheme, onSave, onCreateProject, view, setView, autoSave, setAutoSave }) {
  return (
    <div className={`toolbar ${theme}`}>
      <div className="toolbar-left">
        <div className="toolbar-title">
          <h2>CipherStudio</h2>
        </div>
      </div>
      <div className="toolbar-center">
        <button 
          className={`view-button ${view === 'editor' ? 'active' : ''}`}
          onClick={() => setView('editor')}
          title="Editor Only"
        >
          <FiCode />
          <span>Editor</span>
        </button>
        <button 
          className={`view-button ${view === 'split' ? 'active' : ''}`}
          onClick={() => setView('split')}
          title="Split View"
        >
          <FiColumns />
          <span>Split</span>
        </button>
        <button 
          className={`view-button ${view === 'preview' ? 'active' : ''}`}
          onClick={() => setView('preview')}
          title="Preview Only"
        >
          <FiEye />
          <span>Preview</span>
        </button>
      </div>
      <div className="toolbar-right">
        <button 
          className={`toolbar-button ${autoSave ? 'active' : ''}`}
          onClick={() => setAutoSave(!autoSave)}
          title={autoSave ? 'Autosave On' : 'Autosave Off'}
        >
          {autoSave ? <FiPower /> : <FiX />}
          <span>Auto</span>
        </button>
        <button 
          className="toolbar-button"
          onClick={onSave}
          title="Save Project"
        >
          <FiSave />
          <span>Save</span>
        </button>
        <button 
          className="toolbar-button"
          onClick={onCreateProject}
          title="New Project"
        >
          <FiFilePlus />
          <span>New</span>
        </button>
        <button 
          className="toolbar-button"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </div>
  );
}

export default Toolbar;

