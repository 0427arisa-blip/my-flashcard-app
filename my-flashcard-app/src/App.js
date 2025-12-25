import React, { useState, useEffect } from 'react';
import Card from './Card';
import './App.css';

function App() {
  // 1. ブラウザに保存されたデータを読み込む（なければ初期値）
  const [flashcards, setFlashcards] = useState(() => {
    const saved = localStorage.getItem('my-flashcards');
    return saved ? JSON.parse(saved) : [
      { id: 1, question: "Pneumonia", answer: "肺炎" }
    ];
  });

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  // 2. データの変更があるたびにLocalStorageに保存する
  useEffect(() => {
    localStorage.setItem('my-flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  // 3. 単語を追加する関数
  const addCard = (e) => {
    e.preventDefault();
    if (!question || !answer) return; // 空っぽなら追加しない

    const newCard = {
      id: Date.now(), // 簡易的なID作成
      question: question,
      answer: answer
    };

    setFlashcards([...flashcards, newCard]);
    setQuestion(''); // 入力欄をリセット
    setAnswer('');
  };

  // 4. 単語を削除する関数
  const deleteCard = (id) => {
    setFlashcards(flashcards.filter(card => card.id !== id));
  };

  return (
    <div className="app-container">
      <h1>My単語帳</h1>

      {/* 入力フォーム */}
      <form onSubmit={addCard} className="add-form">
        <input 
          type="text" 
          placeholder="単語" 
          value={question} 
          onChange={(e) => setQuestion(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="意味" 
          value={answer} 
          onChange={(e) => setAnswer(e.target.value)} 
        />
        <button type="submit">追加</button>
      </form>

      <div className="card-grid">
        {flashcards.map(card => (
          <div key={card.id} className="card-wrapper">
            <Card card={card} />
            <button className="delete-btn" onClick={() => deleteCard(card.id)}>削除</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

