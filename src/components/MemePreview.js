 import React from 'react';

  const MemePreview = ({ selectedMeme, topText, bottomText }) => {
    if (!selectedMeme) return null;

    return (
      <section className="preview-section">
        <div className="preview-container">
          <div className="meme-preview">
            <img
              src={selectedMeme.url}
              alt="Preview"
              className="preview-image"
            />
            {topText && (
              <div className="preview-text top-text">{topText}</div>
            )}
            {bottomText && (
              <div className="preview-text bottom-text">{bottomText}</div>
            )}
          </div>
        </div>
      </section>
    );
  };

  export default MemePreview;

  