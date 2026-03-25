import React, { useState, useEffect } from 'react';

// ==============================
// 1. EMPAREJAR (Matching)
// ==============================
export function ChallengeEmparejar({ challenge, onComplete }) {
  const [selectedQ, setSelectedQ] = useState(null);
  const [solved, setSolved] = useState([]);
  const [errorPair, setErrorPair] = useState(null);
  
  // Mixed arrays for visual display
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    // Shuffle left side and right side independently on mount
    const qList = [...challenge.data].sort(() => Math.random() - 0.5);
    const aList = [...challenge.data].sort(() => Math.random() - 0.5);
    setQuestions(qList);
    setAnswers(aList);
  }, [challenge]);

  const handleSelectQ = (qItem) => {
    if (!solved.includes(qItem.q)) setSelectedQ(qItem);
  };

  const handleSelectA = (aItem) => {
    if (!selectedQ || solved.includes(aItem.q)) return; // Need to select Q first

    if (selectedQ.q === aItem.q) {
      // Correct!
      const newSolved = [...solved, selectedQ.q];
      setSolved(newSolved);
      setSelectedQ(null);
      if (newSolved.length === challenge.data.length) {
        setTimeout(() => onComplete(true), 500); // 500ms positive feedback delay
      }
    } else {
      // Incorrect!
      setErrorPair(aItem.a);
      setTimeout(() => {
        setErrorPair(null);
        setSelectedQ(null);
      }, 600); // Visual shake/red flash then reset
    }
  };

  return (
    <div className="flex-col gap-16 w-full" style={{ width: '100%' }}>
      <p style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--color-on-surface-variant)' }}>
        Empareja la columna izquierda con la derecha
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        
        {/* Left Column (Questions) */}
        <div className="flex-col gap-12">
          {questions.map((item, i) => {
            const isSolved = solved.includes(item.q);
            const isSelected = selectedQ?.q === item.q;
            return (
              <button 
                key={`q-${i}`} 
                className={`btn ${isSolved ? 'btn-secondary' : isSelected ? 'btn-primary' : 'btn-glass'}`}
                onClick={() => handleSelectQ(item)}
                disabled={isSolved}
                style={{ padding: '0.75rem', fontSize: '1rem' }}
              >
                {item.q}
              </button>
            )
          })}
        </div>

        {/* Right Column (Answers) */}
        <div className="flex-col gap-12">
          {answers.map((item, i) => {
             const isSolved = solved.includes(item.q);
             const isError = errorPair === item.a;
             // If error, flash red background styling safely
             const errorStyle = isError ? { backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' } : {};

             return (
              <button 
                key={`a-${i}`} 
                className={`btn ${isSolved ? 'btn-secondary' : 'btn-glass'}`}
                onClick={() => handleSelectA(item)}
                disabled={isSolved}
                style={{ padding: '0.75rem', fontSize: '1rem', ...errorStyle }}
              >
                {item.a}
              </button>
             )
          })}
        </div>
      </div>
    </div>
  );
}

// ==============================
// 2. ORDENAR (Ordering)
// ==============================
export function ChallengeOrdenar({ challenge, onComplete }) {
  const [steps, setSteps] = useState([]);
  
  useEffect(() => {
    setSteps(challenge.initialSteps);
  }, [challenge]);

  const handleMoveUp = (idx) => {
    if (idx === 0) return;
    const newSteps = [...steps];
    [newSteps[idx - 1], newSteps[idx]] = [newSteps[idx], newSteps[idx - 1]];
    setSteps(newSteps);
    checkComplete(newSteps);
  };

  const handleMoveDown = (idx) => {
    if (idx === steps.length - 1) return;
    const newSteps = [...steps];
    [newSteps[idx + 1], newSteps[idx]] = [newSteps[idx], newSteps[idx + 1]];
    setSteps(newSteps);
    checkComplete(newSteps);
  };

  const checkComplete = (currentSteps) => {
    if (currentSteps.join() === challenge.correctOrder.join()) {
      setTimeout(() => onComplete(true), 500);
    }
  };

  return (
    <div className="flex-col gap-12 w-full" style={{ width: '100%', maxWidth: '800px' }}>
      <p style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--color-on-surface-variant)' }}>
        Mueve las piezas hasta ordenarlas correctamente:
      </p>
      {steps.map((step, idx) => (
        <div key={idx} className="card card-interactive flex items-center" style={{ padding: '0.75rem', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '1rem', flex: 1, paddingRight: '1rem' }}>{step}</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn btn-glass" 
              style={{ padding: '0.5rem', width: '40px', fontSize: '1.25rem', borderRadius: 'var(--radius-md)' }}
              onClick={() => handleMoveUp(idx)}
              disabled={idx === 0}
            >
              ↑
            </button>
            <button 
              className="btn btn-glass" 
              style={{ padding: '0.5rem', width: '40px', fontSize: '1.25rem', borderRadius: 'var(--radius-md)' }}
              onClick={() => handleMoveDown(idx)}
              disabled={idx === steps.length - 1}
            >
              ↓
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ==============================
// 3. PREGUNTA (Multiple Choice)
// ==============================
export function ChallengePregunta({ challenge, onComplete }) {
  const [errorOpt, setErrorOpt] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const handleSelect = (opt) => {
    if (opt === challenge.answer) {
      setSuccess(true);
      setTimeout(() => onComplete(true), 800);
    } else {
      setErrorOpt(opt);
      setTimeout(() => setErrorOpt(null), 600); 
    }
  };

  return (
    <div className="flex-col gap-16 w-full" style={{ width: '100%', maxWidth: '350px' }}>
      <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.question}
      </p>
      {challenge.options.map((opt, i) => {
        const isError = errorOpt === opt;
        const isCorrect = success && opt === challenge.answer;
        
        // Dynamic classes based on state
        let btnClass = "btn-glass";
        let inlineStyle = {};
        
        if (isCorrect) {
          btnClass = "btn-secondary";
        } else if (isError) {
          inlineStyle = { backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' };
        }

        return (
          <button 
            key={i} 
            className={`btn ${btnClass}`} 
            onClick={() => handleSelect(opt)}
            disabled={success || errorOpt !== null}
            style={inlineStyle}
          >
            {opt}
          </button>
        )
      })}
    </div>
  );
}

// ==============================
// 4. RADAR DE ATENCION (Visual Search)
// ==============================
export function ChallengeRadar({ challenge, onComplete }) {
  const [found, setFound] = useState([]);

  const handleSelect = (item) => {
    if (found.includes(item.id)) return;
    
    if (item.isTarget) {
      const newFound = [...found, item.id];
      setFound(newFound);
      
      if (newFound.length === challenge.targetCount) {
        setTimeout(() => onComplete(true), 600);
      }
    }
  };

  return (
    <div className="flex-col gap-16 w-full" style={{ width: '100%', maxWidth: '350px' }}>
      <p style={{ textAlign: 'center', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.desc}
      </p>
      <p style={{ textAlign: 'center', marginBottom: '1rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
        Faltan: {challenge.targetCount - found.length}
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
        {challenge.grid.map((item) => {
          const isFound = found.includes(item.id);
          
          return (
            <button 
              key={item.id}
              className={`btn ${isFound ? 'btn-secondary' : 'btn-glass'}`}
              onClick={() => handleSelect(item)}
              disabled={isFound}
              style={{ 
                padding: '1rem', 
                fontSize: '1.5rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                aspectRatio: '1/1'
              }}
            >
              {item.icon}
            </button>
          )
        })}
      </div>
    </div>
  );
}

// ==============================
// 5. COMBO FLASH (Fast Trivia)
// ==============================
export function ChallengeCombo({ challenge, onComplete }) {
  const [qaIndex, setQaIndex] = useState(0);
  const [errorOpt, setErrorOpt] = useState(null);
  
  const currentQ = challenge.questions[qaIndex];

  const handleSelect = (opt) => {
    if (opt === currentQ.answer) {
      if (qaIndex + 1 === challenge.questions.length) {
        setTimeout(() => onComplete(true), 500);
      } else {
        setQaIndex(idx => idx + 1);
      }
    } else {
      setErrorOpt(opt);
      setTimeout(() => setErrorOpt(null), 500); 
    }
  };

  return (
    <div className="flex-col gap-16 w-full" style={{ width: '100%', maxWidth: '350px' }}>
      
      {/* Progress Battery */}
      <div className="flex items-center gap-12" style={{ marginBottom: '1rem' }}>
        <p style={{ fontSize: '1rem', color: 'var(--color-on-surface-variant)' }}>Batería Flash:</p>
        <div style={{ flex: 1, display: 'flex', gap: '4px' }}>
          {challenge.questions.map((_, i) => (
            <div key={i} style={{ 
              height: '8px', flex: 1, borderRadius: '4px',
              backgroundColor: i < qaIndex ? 'var(--color-secondary)' : 'var(--color-surface-variant)' 
            }} />
          ))}
        </div>
      </div>

      <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {currentQ.question}
      </p>

      {currentQ.options.map((opt, i) => {
        const isError = errorOpt === opt;
        const inlineStyle = isError ? { backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' } : {};

        return (
          <button 
            key={i} 
            className="btn btn-glass" 
            onClick={() => handleSelect(opt)}
            disabled={errorOpt !== null}
            style={inlineStyle}
          >
            {opt}
          </button>
        )
      })}
    </div>
  );
}

// ==============================
// 6. MEMORIA (Memory Match)
// ==============================
export function ChallengeMemoria({ challenge, onComplete }) {
  const [flipped, setFlipped] = useState([]); // indices
  const [matched, setMatched] = useState([]); // indices
  const [isChecking, setIsChecking] = useState(false);

  const handleCardClick = (idx) => {
    if (isChecking || flipped.includes(idx) || matched.includes(idx)) return;
    
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setIsChecking(true);
      const [firstIdx, secondIdx] = nextFlipped;
      
      if (challenge.deck[firstIdx].icon === challenge.deck[secondIdx].icon) {
        // Match!
        const newMatched = [...matched, firstIdx, secondIdx];
        setTimeout(() => {
          setMatched(newMatched);
          setFlipped([]);
          setIsChecking(false);
          if (newMatched.length === challenge.deck.length) {
            onComplete(true);
          }
        }, 600);
      } else {
        // No match
        setTimeout(() => {
          setFlipped([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex-col gap-16 w-full items-center" style={{ width: '100%', maxWidth: '350px' }}>
      <p style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--color-on-surface-variant)' }}>
        Encuentra las parejas
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', width: '100%' }}>
        {challenge.deck.map((item, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          const isMatched = matched.includes(idx);
          
          return (
            <button 
              key={idx}
              className={`btn ${isMatched ? 'btn-secondary' : isFlipped ? 'btn-primary' : 'btn-glass'}`}
              onClick={() => handleCardClick(idx)}
              style={{ 
                padding: '1rem', 
                fontSize: '2rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                aspectRatio: '1/1',
                transition: 'transform 0.3s'
              }}
            >
              {isFlipped ? item.icon : "❓"}
            </button>
          )
        })}
      </div>
    </div>
  );
}

// ==============================
// 7. CONTAR (Counting Target)
// ==============================
export function ChallengeContar({ challenge, onComplete }) {
  const [errorOpt, setErrorOpt] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const handleSelect = (opt) => {
    if (opt === challenge.answer) {
      setSuccess(true);
      setTimeout(() => onComplete(true), 800);
    } else {
      setErrorOpt(opt);
      setTimeout(() => setErrorOpt(null), 600); 
    }
  };

  return (
    <div className="flex-col gap-24 w-full items-center" style={{ width: '100%', maxWidth: '800px' }}>
      <p style={{ textAlign: 'center', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.desc}
      </p>
      
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', width: '100%' }}>
        {challenge.grid.map((item, i) => (
          <div key={i} style={{ fontSize: '1.5rem', textAlign: 'center' }}>
            {item.icon}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', width: '100%', flexWrap: 'wrap' }}>
        {challenge.options.map((opt, i) => {
          const isError = errorOpt === opt;
          const isCorrect = success && opt === challenge.answer;
          
          let btnClass = "btn-glass";
          let inlineStyle = { minWidth: '60px', padding: '0.75rem' };
          
          if (isCorrect) btnClass = "btn-secondary";
          else if (isError) inlineStyle = { ...inlineStyle, backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' };

          return (
            <button 
              key={i} 
              className={`btn ${btnClass}`} 
              onClick={() => handleSelect(opt)}
              disabled={success || errorOpt !== null}
              style={inlineStyle}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  );
}

// ==============================
// 8. GO / NO-GO (Control de Misión)
// ==============================
export function ChallengeGoNoGo({ challenge, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState('idle'); // idle, success, error
  const [activeItem, setActiveItem] = useState(challenge.sequence[0]);

  useEffect(() => {
    if (currentIndex >= challenge.sequence.length) {
      onComplete(true);
      return;
    }

    setActiveItem(challenge.sequence[currentIndex]);
    setStatus('idle');

    // Auto-advance if they do nothing
    const timer = setTimeout(() => {
      if (challenge.sequence[currentIndex].isNoGo) {
        // Correctly withheld!
        setStatus('success');
      } else {
        // Missed a GO
        setStatus('error');
      }
      setTimeout(() => {
        setCurrentIndex(c => c + 1);
      }, 500); // brief pause to see result before next
    }, 2000); // Extended from 1200ms to allow more processing time

    return () => clearTimeout(timer);
  }, [currentIndex, challenge.sequence, onComplete]);

  const handleTap = () => {
    if (status !== 'idle') return;

    if (activeItem.isNoGo) {
      // Failed to inhibit
      setStatus('error');
    } else {
      // Successfully tapped GO
      setStatus('success');
    }
    
    setTimeout(() => {
      setCurrentIndex(c => c + 1);
    }, 500);
  };

  let iconStyle = { fontSize: '5rem', transition: 'transform 0.1s' };
  if (status === 'success') iconStyle = { ...iconStyle, transform: 'scale(1.2)' };
  if (status === 'error') iconStyle = { ...iconStyle, opacity: 0.5 };

  return (
    <div className="flex-col gap-24 items-center w-full" style={{ maxWidth: '800px' }}>
      <p style={{ textAlign: 'center', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.desc}
      </p>
      
      <div 
        onClick={handleTap}
        className="card"
        style={{ 
          width: '100%', aspectRatio: '1/1', 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          backgroundColor: status === 'error' ? 'var(--color-error)' : status === 'success' ? 'var(--color-surface-variant)' : 'var(--color-surface)',
          transition: 'background-color 0.2s'
        }}
      >
        {activeItem && (
          <div style={iconStyle}>
            {activeItem.icon}
          </div>
        )}
      </div>
      
      <div style={{ display: 'flex', gap: '4px', width: '100%' }}>
        {challenge.sequence.map((_, i) => (
          <div key={i} style={{ 
            height: '4px', flex: 1, borderRadius: '2px',
            backgroundColor: i < currentIndex ? 'var(--color-primary)' : 'var(--color-surface-container)'
          }} />
        ))}
      </div>
    </div>
  );
}

// ==============================
// 9. STROOP (Interferencias)
// ==============================
export function ChallengeStroop({ challenge, onComplete }) {
  const [errorOpt, setErrorOpt] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const handleSelect = (opt) => {
    if (opt === challenge.answer) {
      setSuccess(true);
      setTimeout(() => onComplete(true), 800);
    } else {
      setErrorOpt(opt);
      setTimeout(() => setErrorOpt(null), 600); 
    }
  };

  return (
    <div className="flex-col gap-24 items-center w-full" style={{ maxWidth: '800px' }}>
      <p style={{ textAlign: 'center', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.desc}
      </p>

      <div className="card text-center" style={{ width: '100%', padding: '3rem 1rem' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: challenge.hexColor, margin: 0 }}>
          {challenge.word}
        </h2>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', width: '100%', flexWrap: 'wrap' }}>
        {challenge.options.map((opt, i) => {
          const isError = errorOpt === opt;
          const isCorrect = success && opt === challenge.answer;
          
          let btnClass = "btn-glass";
          let inlineStyle = { minWidth: '100px', padding: '1rem', fontSize: '1.25rem', fontWeight: 'bold' };
          
          if (isCorrect) btnClass = "btn-secondary";
          else if (isError) inlineStyle = { ...inlineStyle, backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' };

          return (
            <button 
              key={i} 
              className={`btn ${btnClass}`} 
              onClick={() => handleSelect(opt)}
              disabled={success || errorOpt !== null}
              style={inlineStyle}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  );
}

// ==============================
// 10. SECUENCIA (Working Memory)
// ==============================
export function ChallengeSecuencia({ challenge, onComplete }) {
  const [phase, setPhase] = useState('showing'); // 'showing' or 'playing'
  const [playbackIndex, setPlaybackIndex] = useState(-1);
  const [userIndex, setUserIndex] = useState(0);
  const [errorIcon, setErrorIcon] = useState(null);
  const [tapFlash, setTapFlash] = useState(null);

  // Playback the sequence
  useEffect(() => {
    if (phase === 'showing') {
      setUserIndex(0);
      let step = 0;
      
      // Brief pause before starting
      const startTimer = setTimeout(() => {
        const interval = setInterval(() => {
          if (step < challenge.sequence.length) {
            setPlaybackIndex(step);
            // Hide it briefly to create a blinking effect if consecutive items are the same
            setTimeout(() => setPlaybackIndex(-1), 600);
            step++;
          } else {
            clearInterval(interval);
            setPlaybackIndex(-1);
            setPhase('playing');
          }
        }, 1000);
        return () => clearInterval(interval);
      }, 500);
      
      return () => clearTimeout(startTimer);
    }
  }, [phase, challenge.sequence]);

  const handleTap = (icon) => {
    if (phase !== 'playing') return;

    // Visual feedback for ADHD (so users know the button registered their tap immediately)
    setTapFlash(icon);
    setTimeout(() => setTapFlash(null), 150);

    if (icon === challenge.sequence[userIndex]) {
      // Correct!
      const nextIndex = userIndex + 1;
      setUserIndex(nextIndex);
      if (nextIndex === challenge.sequence.length) {
        setPhase('success');
        setTimeout(() => onComplete(true), 800);
      }
    } else {
      // Wrong! Show error, then replay
      setErrorIcon(icon);
      setTimeout(() => {
        setErrorIcon(null);
        setPhase('showing');
      }, 1000);
    }
  };

  return (
    <div className="flex-col gap-24 items-center w-full" style={{ maxWidth: '800px' }}>
      <p style={{ textAlign: 'center', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>
        {challenge.desc}
      </p>

      <div style={{
        textAlign: 'center', 
        fontSize: '1rem',
        color: phase === 'showing' ? 'var(--color-primary)' : phase === 'success' ? 'var(--color-secondary)' : 'var(--color-on-surface-variant)',
        fontWeight: 'bold',
        height: '24px'
      }}>
        {phase === 'showing' ? "Memoriza la ruta..." : phase === 'playing' ? "¡Tu turno!" : "¡Correcto!"}
      </div>

      <div style={{ 
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%',
        pointerEvents: phase === 'playing' ? 'auto' : 'none' 
      }}>
        {challenge.grid.map((icon, i) => {
          // It's lit if it's currently in playback, or briefly lit when user taps successfully, but we want a simple UI
          // If playbackIndex matches this icon's position in the sequence
          const isLit = (phase === 'showing' && challenge.sequence[playbackIndex] === icon);
          const isError = errorIcon === icon;
          const isTapped = tapFlash === icon;
          
          let btnClass = (isLit || isTapped) ? 'btn-primary' : 'btn-glass';
          let inlineStyle = { 
            aspectRatio: '1/1', fontSize: '3rem', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.1s ease-out'
          };

          if (isError) {
            inlineStyle = { ...inlineStyle, backgroundColor: 'var(--color-error)', transform: 'scale(0.95)' };
          } else if (isLit || isTapped) {
            inlineStyle = { ...inlineStyle, transform: 'scale(1.05)', boxShadow: '0 0 20px var(--color-primary)' };
          }

          return (
            <button 
              key={i}
              className={`btn ${btnClass}`}
              style={inlineStyle}
              onClick={() => handleTap(icon)}
            >
              {icon}
            </button>
          )
        })}
      </div>
      
      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        {challenge.sequence.map((_, i) => (
          <div key={i} style={{ 
            width: '12px', height: '12px', borderRadius: '50%',
            backgroundColor: i < userIndex ? 'var(--color-secondary)' : 'var(--color-surface-container)'
          }} />
        ))}
      </div>
    </div>
  );
}
