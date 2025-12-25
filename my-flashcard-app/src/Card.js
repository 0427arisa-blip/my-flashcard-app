// Card.js
import React, { useState } from 'react';
import './Card.css';

function Card({ card }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div 
      className={`card ${flipped ? 'flipped' : ''}`} 
      onClick={() => setFlipped(!flipped)}
    >
      {/* card-content の中身を、状態によって出し分けます */}
      <div className="card-content">
        {flipped ? (
          <div className="back">{card.answer}</div>
        ) : (
          <div className="front">{card.question}</div>
        )}
      </div>
    </div>
  );
}

export default Card;