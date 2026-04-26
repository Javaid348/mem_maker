 import React from 'react';

  const MemeForm = ({ topText, bottomText, onTopTextChange, onBottomTextChange, onGenerate, onDownload, onReset, generatedMeme }) => {
    return (
      <section className="editor-section">
        <div className="editor-header">
          <h2 className="section-title">Customize Meme</h2>
        </div>

        <div className="input-group">
          <div className="input-wrapper">
            <label>Top Text</label>
            <input
              type="text"
              placeholder="Enter top text"
              value={topText}
              onChange={(e) => onTopTextChange(e.target.value)}
              className="text-input"
            />
          </div>
          <div className="input-wrapper">
            <label>Bottom Text</label>
            <input
              type="text"
              placeholder="Enter bottom text"
              value={bottomText}
              onChange={(e) => onBottomTextChange(e.target.value)}
              className="text-input"
            />
          </div>
        </div>

        <div className="action-buttons">
          <button
            onClick={onDownload}
            className="btn btn-primary"
          >
            Download
          </button>
          <button
            onClick={onReset}
            className="btn btn-outline"
          >
            Choose Another
          </button>
        </div>
      </section>
    );
  };

  export default MemeForm;