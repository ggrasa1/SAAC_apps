import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Card from './components/Card';
import Sidebar from './components/Sidebar';
import Instructions from './components/Instructions';
import { cards as allCards } from './data/cards';
import { CardData } from './types';

// Funció per barrejar un array
const shuffleArray = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

type AppMode = 'menu' | 'components' | 'types';

const App: React.FC = () => {
  const [appMode, setAppMode] = useState<AppMode>('menu');
  const [currentCards, setCurrentCards] = useState<CardData[]>([]);
  const [remainingCards, setRemainingCards] = useState<CardData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const startGame = (category: 'components' | 'types') => {
    const filtered = allCards.filter(card => card.category === category);
    const shuffled = shuffleArray(filtered);
    
    setCurrentCards(shuffled.slice(0, 20));
    setRemainingCards(shuffled.slice(20));
    setCurrentIndex(0);
    setIsFlipped(false);
    setAppMode(category);
  };

  const generateMore = () => {
    const newCards = remainingCards.slice(0, 10);
    setCurrentCards(prev => [...prev, ...newCards]);
    setRemainingCards(prev => prev.slice(10));
  };

  const handleNext = useCallback(() => {
    if (currentIndex < currentCards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  }, [currentIndex, currentCards.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  }, [currentIndex]);
  
  const handleFlip = () => {
    if (currentCards.length > 0) {
      setIsFlipped(!isFlipped);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (appMode === 'menu') return;

      if (event.key === 'ArrowRight') handleNext();
      else if (event.key === 'ArrowLeft') handlePrev();
      else if (event.key === ' ') {
        event.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, appMode]);

  const currentCard = currentCards[currentIndex];
  
  const headerTitle = useMemo(() => {
    if (appMode === 'components') return 'Components del Signe';
    if (appMode === 'types') return 'Tipus de Signes';
    return 'Semiòtica Interactiva';
  }, [appMode]);

  if (appMode === 'menu') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white text-center p-8">
        <h1 className="text-6xl font-bold drop-shadow-lg mb-12">Els signes</h1>
        <div className="flex flex-col md:flex-row gap-6">
          <button 
            onClick={() => startGame('components')}
            className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-5 rounded-lg font-bold text-xl transition-transform transform hover:scale-105 shadow-2xl">
            Components del Signe
            <span className="block text-sm font-normal mt-1">(Significat, Significant, Referent)</span>
          </button>
          <button 
            onClick={() => startGame('types')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-lg font-bold text-xl transition-transform transform hover:scale-105 shadow-2xl">
            Tipus de Signes
            <span className="block text-sm font-normal mt-1">(Icona, Índex, Símbol)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 text-gray-800 flex flex-col items-center font-sans">
      <header className="w-full max-w-6xl mx-auto text-center mb-8">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">{headerTitle}</h1>
      </header>
      
      <div className="flex items-start justify-center gap-8 w-full max-w-6xl">
        <Sidebar isVisible={isSidebarVisible} mode={appMode} />

        <main className="flex flex-col items-center flex-grow">
          {currentCard ? (
            <Card
              content={currentCard.content}
              answer={currentCard.answer}
              isFlipped={isFlipped}
              onFlip={handleFlip}
            />
          ) : (
            <div className="w-96 h-96 flex items-center justify-center bg-white rounded-xl shadow-lg border-2 border-indigo-200">
              <p className="text-center text-gray-600 p-4">Carregant targetes...</p>
            </div>
          )}
          
          <div className="flex items-center justify-center mt-6 w-96">
            <button onClick={handlePrev} className="px-6 py-3 bg-white rounded-full shadow-lg text-indigo-600 font-bold hover:bg-indigo-100 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed" disabled={currentIndex === 0}>
              &larr; Anterior
            </button>
            <span className="text-white font-semibold mx-4">{`${currentIndex + 1} / ${currentCards.length}`}</span>
            <button onClick={handleNext} className="px-6 py-3 bg-white rounded-full shadow-lg text-indigo-600 font-bold hover:bg-indigo-100 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed" disabled={currentIndex === currentCards.length - 1}>
              Següent &rarr;
            </button>
          </div>

          {currentIndex === currentCards.length - 1 && remainingCards.length > 0 && (
            <div className="mt-6">
              <button onClick={generateMore} className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg animate-pulse">
                ✨ Generar 10 més
              </button>
            </div>
          )}

          <div className="absolute top-8 right-8 flex gap-4">
             <button 
                onClick={() => setAppMode('menu')}
                className="px-4 py-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition text-sm">
                Tornar al Menú
              </button>
              <button 
                onClick={() => setIsSidebarVisible(!isSidebarVisible)}
                className="px-4 py-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition text-sm">
                {isSidebarVisible ? 'Amaga' : 'Mostra'} Conceptes
              </button>
          </div>
        </main>
      </div>

      <Instructions />
    </div>
  );
};

export default App;