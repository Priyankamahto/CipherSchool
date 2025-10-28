import React, { useState } from 'react';
import { FiFile, FiPlus, FiTrash2, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import './FileManager.css';

function FileManager({ files, activeFileId, onSelectFile, onDeleteFile, onCreateFile, onRenameFile, theme }) {
  const [renamingId, setRenamingId] = useState(null);
  const [newName, setNewName] = useState('');

  const handleRenameStart = (file) => {
    setRenamingId(file.id);
    setNewName(file.name);
  };

  const handleRenameSubmit = (e, fileId) => {
    e.preventDefault();
    e.stopPropagation();
    if (newName && newName.trim()) {
      onRenameFile(fileId, newName.trim());
    }
    setRenamingId(null);
    setNewName('');
  };

  const handleRenameCancel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setRenamingId(null);
    setNewName('');
  };

  return (
    <div className={`file-manager sidebar ${theme}`}>
      <div className="file-manager-header">
        <h3>Files</h3>
        <button 
          className="icon-button"
          onClick={() => {
            const name = window.prompt('File name:', 'new-file.js');
            if (name) {
              onCreateFile(name);
            }
          }}
          title="New File"
        >
          <FiPlus />
        </button>
      </div>
      <div className="file-list">
        {files.map(file => (
          <div key={file.id} className={`file-item ${theme} ${file.id === activeFileId ? 'active' : ''}`}>
            {renamingId === file.id ? (
              <form 
                onSubmit={(e) => handleRenameSubmit(e, file.id)}
                className="rename-form"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="rename-input"
                  autoFocus
                  onBlur={(e) => {
                    setTimeout(() => {
                      if (renamingId === file.id) {
                        handleRenameCancel(e);
                      }
                    }, 200);
                  }}
                />
                <div className="rename-buttons">
                  <button type="submit" className="icon-button-small">
                    <FiSave />
                  </button>
                  <button type="button" onClick={(e) => handleRenameCancel(e)} className="icon-button-small">
                    <FiX />
                  </button>
                </div>
              </form>
            ) : (
              <>
                <FiFile className="file-icon" />
                <span 
                  className="file-name"
                  onClick={() => onSelectFile(file.id)}
                >
                  {file.name}
                </span>
                <div className="file-actions">
                  <button 
                    className="icon-button-small"
                    onClick={() => handleRenameStart(file)}
                    title="Rename"
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="icon-button-small"
                    onClick={() => {
                      if (window.confirm(`Delete ${file.name}?`)) {
                        onDeleteFile(file.id);
                      }
                    }}
                    title="Delete"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FileManager;

