 import React, { useState, useEffect, useCallback } from 'react';
  import Header from './components/Header';
  import MemeGrid from './components/MemeGrid';
  import MemeForm from './components/MemeForm';
  import MemePreview from './components/MemePreview';
  import './components/MemeGenerator.css';

  const App = () => {
    const [memes, setMemes] = useState([]);
    const [selectedMeme, setSelectedMeme] = useState(null);
    const [topText, setTopText] = useState('');
    const [bottomText, setBottomText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [generatedMeme, setGeneratedMeme] = useState(null);
    const [isCustomImage, setIsCustomImage] = useState(false);

    const fetchMemes = async () => {
      setIsLoading(true);
      setError('');
      try {
        const localMemes = [
          { id: 'local-1', name: 'Local Meme 1', url: '/01.jfif' },
          { id: 'local-2', name: 'Local Meme 2', url: '/02.jfif' },
          { id: 'local-3', name: 'Local Meme 3', url: '/03.jfif' },
          { id: 'local-4', name: 'Local Meme 4', url: '/04.jfif' },
          { id: 'local-5', name: 'Local Meme 5', url: '/05.jfif' },
          { id: 'local-6', name: 'Local Meme 6', url: '/06.jfif' },
          { id: 'local-7', name: 'Local Meme 7', url: '/07.jfif' },
          { id: 'local-8', name: 'Local Meme 8', url: '/08.jfif' },
          { id: 'local-9', name: 'Local Meme 9', url: '/09.jfif' },
          { id: 'local-10', name: 'Local Meme 10', url: '/10.jfif' },
          { id: 'local-11', name: 'Local Meme 11', url: '/11.jfif' },
        ];

        const response = await fetch('https://api.imgflip.com/get_memes');
        const data = await response.json();
        if (data.success) {
          setMemes([...localMemes, ...data.data.memes.slice(0, 10)]);
        } else {
          setMemes(localMemes);
        }
      } catch (err) {
        console.error('Failed to fetch from API, using local memes only');
        const localMemes = [
          { id: 'local-1', name: 'Local Meme 1', url: '/01.jfif' },
          { id: 'local-2', name: 'Local Meme 2', url: '/02.jfif' },
          { id: 'local-3', name: 'Local Meme 3', url: '/03.jfif' },
          { id: 'local-4', name: 'Local Meme 4', url: '/04.jfif' },
          { id: 'local-5', name: 'Local Meme 5', url: '/05.jfif' },
          { id: 'local-6', name: 'Local Meme 6', url: '/06.jfif' },
          { id: 'local-7', name: 'Local Meme 7', url: '/07.jfif' },
          { id: 'local-8', name: 'Local Meme 8', url: '/08.jfif' },
          { id: 'local-9', name: 'Local Meme 9', url: '/09.jfif' },
          { id: 'local-10', name: 'Local Meme 10', url: '/10.jfif' },
          { id: 'local-11', name: 'Local Meme 11', url: '/11.jfif' },
        ];
        setMemes(localMemes);
      } finally {
        setIsLoading(false);
      }
    };

    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setSelectedMeme({
            url: event.target.result,
            name: 'Custom Image'
          });
          setIsCustomImage(true);
        };
        reader.readAsDataURL(file);
      }
    };

    const resetMeme = () => {
      setSelectedMeme(null);
      setTopText('');
      setBottomText('');
      setGeneratedMeme(null);
      setIsCustomImage(false);
    };

    const selectRandomMeme = useCallback(() => {
      if (memes.length > 0) {
        const randomIndex = Math.floor(Math.random() * memes.length);
        const randomMeme = memes[randomIndex];
        setSelectedMeme(randomMeme);
        setIsCustomImage(false);
      }
    }, [memes]);

    const generateMeme = useCallback(() => {
      if (selectedMeme) {
        setGeneratedMeme(selectedMeme.url);
      }
    }, [selectedMeme]);

    const downloadMeme = useCallback(() => {
      if (selectedMeme) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = selectedMeme.url;

        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          canvas.width = img.width;
          canvas.height = img.height;

          ctx.drawImage(img, 0, 0);

          // Calculate font size based on image width
          const fontSize = Math.floor(canvas.width / 10);
          ctx.font = `bold ${fontSize}px Impact`;
          ctx.fillStyle = 'white';
          ctx.textAlign = 'center';
          ctx.lineWidth = fontSize / 10;
          ctx.strokeStyle = 'black';

          if (topText) {
            ctx.textBaseline = 'top';
            ctx.strokeText(topText.toUpperCase(), canvas.width / 2, 20);
            ctx.fillText(topText.toUpperCase(), canvas.width / 2, 20);
          }

          if (bottomText) {
            ctx.textBaseline = 'bottom';
            ctx.strokeText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20);
            ctx.fillText(bottomText.toUpperCase(), canvas.width / 2, canvas.height - 20);
          }

          const link = document.createElement('a');
          link.download = `meme-${Date.now()}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
        };
      }
    }, [selectedMeme, topText, bottomText]);

    useEffect(() => {
      fetchMemes();
    }, []);

    return (
      <div className="meme-generator-app">
        <Header />
        <main className="main-content">
          <div className="container">
            {!selectedMeme ? (
              <MemeGrid
                memes={memes}
                selectedMeme={selectedMeme}
                onSelectMeme={setSelectedMeme}
                isLoading={isLoading}
                error={error}
                onRefresh={fetchMemes}
                onSelectRandom={selectRandomMeme}
                onUpload={handleImageUpload}
              />
            ) : (
              <div className="editor-layout">
                <div className="preview-column">
                  <MemePreview
                    selectedMeme={selectedMeme}
                    topText={topText}
                    bottomText={bottomText}
                  />
                </div>
                <div className="form-column">
                  <MemeForm
                    topText={topText}
                    bottomText={bottomText}
                    onTopTextChange={setTopText}
                    onBottomTextChange={setBottomText}
                    onGenerate={generateMeme}
                    onDownload={downloadMeme}
                    onReset={resetMeme}
                    generatedMeme={generatedMeme}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  };

  export default App;