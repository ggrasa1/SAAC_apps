
import React from 'react';

interface CardProps {
  content: string;
  answer: string;
  isFlipped: boolean;
  onFlip: () => void;
}

const Card: React.FC<CardProps> = ({ content, answer, isFlipped, onFlip }) => {
  const cardClasses = `card-flip w-96 h-96 cursor-pointer ${isFlipped ? 'card-flipped' : ''}`;

  return (
    <div className={cardClasses} onClick={onFlip}>
      <div className="card-inner relative w-full h-full">
        {/* Front of card */}
        <div className="card-front absolute inset-0 bg-white rounded-xl shadow-lg border-2 border-indigo-200 flex flex-col items-center justify-center p-8">
          <div className="text-center" dangerouslySetInnerHTML={{ __html: content }} />
          <div className="absolute bottom-4 text-sm text-gray-500">
            Clica per veure la resposta
          </div>
        </div>
        {/* Back of card */}
        <div className="card-back absolute inset-0 bg-indigo-600 rounded-xl shadow-lg flex flex-col items-center justify-center p-8 text-white">
          <div className="text-center" dangerouslySetInnerHTML={{ __html: answer }} />
          <div className="absolute bottom-4 text-sm text-indigo-200">
            Clica per tornar
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
