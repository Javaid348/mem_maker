 import React from 'react';

  const MemeGrid = ({ memes, selectedMeme, onSelectMeme, isLoading, error, onRefresh, onSelectRandom, onUpload }) => {
    return (
      <section className="memes-section">
        <div className="section-header">
          <h2 className="section-title">Choose a Template</h2>
          <div className="button-group">
            <label className="btn btn-upload">
              <input
                type="file"
                accept="image/*"
                onChange={onUpload}
                style={{ display: 'none' }}
              />
              Upload Image
            </label>
            <button
              onClick={onRefresh}
              className={`btn ${isLoading ? 'btn-loading' : 'btn-secondary'}`}
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Refresh'}
            </button>
            <button
              onClick={onSelectRandom}
              className="btn btn-primary"
              disabled={isLoading || memes.length === 0}
            >
              Random
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {isLoading && (
          <div className="loading-container">
            <div className="loader"></div>
            <p>Loading memes...</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="memes-grid">
            {memes.map((meme) => (
              <div
                key={meme.id}
                className={`meme-card ${selectedMeme?.id === meme.id ? 'selected' : ''}`}
                onClick={() => onSelectMeme(meme)}
              >
                <img
                  src={meme.url}
                  alt={meme.name}
                  className="meme-image"
                  loading="lazy"
                />
                <div className="meme-name">{meme.name}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  export default MemeGrid;