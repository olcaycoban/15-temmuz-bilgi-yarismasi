import React, { useState } from 'react';
import './App.css';
import questions from './questions';

const TOTAL = questions.length;

function App() {
  const [screen, setScreen] = useState('start'); // start | quiz | result
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleStart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setAnswers([]);
    setScreen('quiz');
  };

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const isCorrect = idx === questions[current].dogru;
    if (isCorrect) setScore((s) => s + 1);
    setAnswers((prev) => [...prev, { selected: idx, correct: questions[current].dogru }]);
  };

  const handleNext = () => {
    if (current + 1 < TOTAL) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setScreen('result');
    }
  };

  const getOptionClass = (idx) => {
    if (!answered) return 'option';
    if (idx === questions[current].dogru) return 'option correct';
    if (idx === selected && idx !== questions[current].dogru) return 'option wrong';
    return 'option';
  };

  const getResultMessage = () => {
    if (score === TOTAL) return { text: '🏆 Mükemmel! Tüm soruları doğru yanıtladınız!', cls: 'msg-perfect' };
    if (score >= 7) return { text: '🌟 Harika! Çok iyi bir sonuç!', cls: 'msg-great' };
    if (score >= 5) return { text: '👍 İyi! Biraz daha çalışırsanız mükemmel olur.', cls: 'msg-good' };
    return { text: '📚 Daha fazla çalışmanız gerekiyor.', cls: 'msg-low' };
  };

  if (screen === 'start') {
    return (
      <div className="app">
        <div className="card start-card">
          <img src="/iletisim.png" alt="İletişim Başkanlığı" className="logo" />
          <h1 className="main-title">15 Temmuz</h1>
          <h2 className="sub-title">Demokrasi ve Millî Birlik Günü</h2>
          <p className="org-name">İletişim Başkanlığı<br />Konya Bölge Müdürlüğü</p>
          <p className="quiz-info">{TOTAL} Soruluk Bilgi Yarışması</p>
          <button className="btn-start" onClick={handleStart}>Yarışmaya Başla</button>
          <div className="flag-strip" />
        </div>
      </div>
    );
  }

  if (screen === 'quiz') {
    const q = questions[current];
    return (
      <div className="app">
        <div className="card quiz-card">
          <div className="quiz-header">
            <img src="/iletisim.png" alt="İletişim Başkanlığı" className="logo-small" />
            <span className="counter">{current + 1} / {TOTAL}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((current + 1) / TOTAL) * 100}%` }} />
          </div>
          <h2 className="question-text">{q.soru}</h2>
          <div className="options">
            {q.secenekler.map((s, idx) => (
              <button
                key={idx}
                className={getOptionClass(idx)}
                onClick={() => handleSelect(idx)}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{s}</span>
                {answered && idx === q.dogru && <span className="icon">✓</span>}
                {answered && idx === selected && idx !== q.dogru && <span className="icon">✗</span>}
              </button>
            ))}
          </div>
          {answered && (
            <div className="explanation">
              <p>{q.aciklama}</p>
            </div>
          )}
          {answered && (
            <button className="btn-next" onClick={handleNext}>
              {current + 1 < TOTAL ? 'Sonraki Soru →' : 'Sonuçları Gör'}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (screen === 'result') {
    const msg = getResultMessage();
    return (
      <div className="app">
        <div className="card result-card">
          <img src="/iletisim.png" alt="İletişim Başkanlığı" className="logo" />
          <h2 className="result-title">Yarışma Tamamlandı!</h2>
          <div className="score-circle">
            <span className="score-num">{score}</span>
            <span className="score-total">/ {TOTAL}</span>
          </div>
          <p className={`result-msg ${msg.cls}`}>{msg.text}</p>
          <div className="answers-summary">
            {questions.map((q, i) => (
              <div key={i} className={`summary-item ${answers[i]?.selected === q.dogru ? 'sum-correct' : 'sum-wrong'}`}>
                <span className="sum-icon">{answers[i]?.selected === q.dogru ? '✓' : '✗'}</span>
                <span className="sum-text">{i + 1}. {q.soru}</span>
              </div>
            ))}
          </div>
          <button className="btn-start" onClick={handleStart}>Tekrar Oyna</button>
          <p className="footer-text">İletişim Başkanlığı · Konya Bölge Müdürlüğü</p>
        </div>
      </div>
    );
  }

  return null;
}

export default App;
