import React, { useState, useEffect } from 'react';
import { Play, Activity, Settings, Star, RotateCcw, CheckCircle, ArrowRight, ArrowLeft, Trophy, Zap, Target, Clock, TrendingUp, Download } from 'lucide-react';
import { ChallengeEmparejar, ChallengeOrdenar, ChallengePregunta, ChallengeRadar, ChallengeCombo, ChallengeMemoria, ChallengeContar, ChallengeGoNoGo, ChallengeStroop, ChallengeSecuencia } from './components/Challenges.jsx';
import { generateMission } from './utils/challengeGenerator.js';

const PROGRESS_STORAGE_KEYS = [
  'focus_streak',
  'focus_missions',
  'focus_best_streak',
  'focus_total_challenges',
  'focus_challenge_stats',
  'focus_today',
];

const readStoredJson = (key, fallback) => {
  try {
    const rawValue = localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallback;
  } catch {
    return fallback;
  }
};

const readTodayChallenges = () => {
  const savedProgress = readStoredJson('focus_today', null);
  if (savedProgress?.date === new Date().toDateString()) {
    return savedProgress.count;
  }
  return 0;
};

const isStandaloneMode = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

const isIosDevice = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);

export default function App() {
  const [appState, setAppState] = useState('HOME');
  
  // Persisted state
  const [streak, setStreak] = useState(() => Number(localStorage.getItem('focus_streak')) || 0);
  const [missionsCompleted, setMissionsCompleted] = useState(() => Number(localStorage.getItem('focus_missions')) || 0);
  const [bestStreak, setBestStreak] = useState(() => Number(localStorage.getItem('focus_best_streak')) || 0);
  const [totalChallenges, setTotalChallenges] = useState(() => Number(localStorage.getItem('focus_total_challenges')) || 0);
  const [challengeStats, setChallengeStats] = useState(() => readStoredJson('focus_challenge_stats', {}));
  const [todayChallenges, setTodayChallenges] = useState(readTodayChallenges);

  // Settings state
  const [isCalmMode, setIsCalmMode] = useState(() => localStorage.getItem('focus_set_calm') === 'true');
  const [isLargeText, setIsLargeText] = useState(() => localStorage.getItem('focus_set_large') === 'true');
  const [missionLength, setMissionLength] = useState(() => localStorage.getItem('focus_mission_length') || 'normal');
  const [theme, setTheme] = useState(() => localStorage.getItem('focus_theme') || 'dark');
  const [installPromptEvent, setInstallPromptEvent] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => isStandaloneMode());

  // Sync basic state
  useEffect(() => {
    localStorage.setItem('focus_streak', streak);
    localStorage.setItem('focus_missions', missionsCompleted);
    localStorage.setItem('focus_best_streak', bestStreak);
    localStorage.setItem('focus_total_challenges', totalChallenges);
    localStorage.setItem('focus_challenge_stats', JSON.stringify(challengeStats));
    localStorage.setItem('focus_today', JSON.stringify({ date: new Date().toDateString(), count: todayChallenges }));
  }, [streak, missionsCompleted, bestStreak, totalChallenges, challengeStats, todayChallenges]);

  // Sync settings and apply side-effects
  useEffect(() => {
    localStorage.setItem('focus_set_calm', isCalmMode);
    localStorage.setItem('focus_set_large', isLargeText);
    localStorage.setItem('focus_mission_length', missionLength);
    localStorage.setItem('focus_theme', theme);
    
    // Apply large text CSS to HTML root
    if (isLargeText) {
      document.documentElement.classList.add('text-large');
    } else {
      document.documentElement.classList.remove('text-large');
    }

    // Apply theme class
    if (theme === 'light') {
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
    }
  }, [isCalmMode, isLargeText, missionLength, theme]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPromptEvent(event);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPromptEvent(null);
    };

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (event) => {
      setIsInstalled(event.matches || window.navigator.standalone === true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    mediaQuery.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, []);

  // Current session state
  const [mission, setMission] = useState(null);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const currentChallenge = mission?.challenges[currentChallengeIdx] ?? null;

  const handleStartMission = () => {
    const newMission = generateMission(missionLength);
    setMission(newMission);
    setCurrentChallengeIdx(0);
    setAppState('MISSION_BRIEF');
  };

  const handleNextChallenge = () => {
    setAppState('CHALLENGE');
  };

  const handleChallengeComplete = (success) => {
    if (success) {
      setStreak(s => {
        const newStreak = s + 1;
        setBestStreak(b => Math.max(b, newStreak));
        return newStreak;
      });
    }
    // Track per-type stats
    const challengeType = mission.challenges[currentChallengeIdx]?.type;
    if (challengeType) {
      setChallengeStats(prev => ({
        ...prev,
        [challengeType]: (prev[challengeType] || 0) + 1
      }));
    }
    setTotalChallenges(t => t + 1);
    setTodayChallenges(t => t + 1);
    setAppState('FEEDBACK');
  };

  const handleGoToRest = () => {
    setAppState('REST');
  };

  const handleEndRest = () => {
    const nextIdx = currentChallengeIdx + 1;
    if (nextIdx < mission.challenges.length) {
      setCurrentChallengeIdx(nextIdx);
      setAppState('CHALLENGE');
    } else {
      setMissionsCompleted(m => m + 1);
      setAppState('REWARD');
    }
  };

  const handleGoHome = () => setAppState('HOME');
  const handleShowProgress = () => setAppState('PROGRESS');
  const handleShowSettings = () => setAppState('SETTINGS');
  const handleInstallApp = async () => {
    if (!installPromptEvent) return;

    await installPromptEvent.prompt();
    await installPromptEvent.userChoice;
    setInstallPromptEvent(null);
  };

  const handleResetStats = () => {
    if (window.confirm('¿Seguro que quieres borrar todo tu progreso? Esto no se puede deshacer.')) {
      setStreak(0);
      setMissionsCompleted(0);
      setBestStreak(0);
      setTotalChallenges(0);
      setChallengeStats({});
      setTodayChallenges(0);
      
      PROGRESS_STORAGE_KEYS.forEach((storageKey) => {
        localStorage.removeItem(storageKey);
      });
    }
  };

  return (
    <div className="app-container" style={{ position: 'relative' }}>


      {appState === 'HOME' && (
        <ScreenHome 
          onPlay={handleStartMission} 
          onProgress={handleShowProgress} 
          onSettings={handleShowSettings}
          onInstall={handleInstallApp}
          canInstall={Boolean(installPromptEvent)}
          isInstalled={isInstalled}
          showIosInstallHint={!isInstalled && !installPromptEvent && isIosDevice()}
          streak={streak} 
        />
      )}
      {appState === 'SETTINGS' && (
        <ScreenSettings 
          isCalmMode={isCalmMode} setIsCalmMode={setIsCalmMode}
          isLargeText={isLargeText} setIsLargeText={setIsLargeText}
          missionLength={missionLength} setMissionLength={setMissionLength}
          theme={theme} setTheme={setTheme}
          onResetStats={handleResetStats}
        />
      )}
      {appState === 'PROGRESS' && (
        <ScreenProgress 
          streak={streak}
          bestStreak={bestStreak}
          missionsCount={missionsCompleted} 
          totalChallenges={totalChallenges}
          challengeStats={challengeStats}
          todayChallenges={todayChallenges}
        />
      )}
      {appState === 'MISSION_BRIEF' && mission && (
        <ScreenMissionBrief mission={mission} />
      )}
      {appState === 'CHALLENGE' && currentChallenge && (
        <ScreenChallenge 
          key={currentChallenge.id}
          challenge={currentChallenge} 
          onComplete={handleChallengeComplete} 
          isCalmMode={isCalmMode}
        />
      )}
      {appState === 'FEEDBACK' && (
        <ScreenFeedback />
      )}
      {appState === 'REST' && (
        <ScreenRest onNext={handleEndRest} />
      )}
      {appState === 'REWARD' && (
        <ScreenReward streak={streak} onHome={handleGoHome} />
      )}

      {/* GLOBAL BOTTOM NAVIGATION BAR */}
      {['MISSION_BRIEF', 'CHALLENGE', 'FEEDBACK', 'REST', 'SETTINGS', 'PROGRESS'].includes(appState) && (
        <div className="flex items-center justify-between" style={{ width: '100%', marginTop: 'auto', paddingTop: '1rem', flexShrink: 0 }}>
          <button 
            className="btn btn-glass" 
            onClick={handleGoHome} 
            style={{ padding: '0.5rem 1rem', display: 'flex', gap: '8px', alignItems: 'center' }} 
          >
            <ArrowLeft size={20} /> <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>
              {['SETTINGS', 'PROGRESS'].includes(appState) ? 'Volver' : 'Abandonar'}
            </span>
          </button>
          
          {appState === 'MISSION_BRIEF' && (
            <button className="btn btn-primary" onClick={handleNextChallenge} style={{ padding: '0.5rem 1.5rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>Iniciar</span> <ArrowRight size={20} />
            </button>
          )}
          
          {appState === 'FEEDBACK' && (
            <button className="btn btn-primary" onClick={handleGoToRest} style={{ padding: '0.5rem 1.5rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>Continuar</span> <ArrowRight size={20} />
            </button>
          )}

          {appState === 'REST' && (
            <button className="btn btn-glass" onClick={handleEndRest} style={{ padding: '0.5rem 1rem' }}>
              Saltar
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// =======================
// SCREENS
// =======================

function ScreenHome({ onPlay, onProgress, onSettings, onInstall, canInstall, isInstalled, showIosInstallHint, streak }) {
  return (
    <div className="flex-col items-center justify-center gap-24" style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
      <div className="text-center" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Focus Quest</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-on-surface-variant)', marginBottom: '1rem' }}>La base espacial de concentración</p>
        {streak > 0 && (
          <p style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-secondary)' }}>
            🔥 Racha actual: {streak}
          </p>
        )}
      </div>

      <button className="btn btn-primary" onClick={onPlay} style={{ width: '100%', maxWidth: '300px' }}>
        <Play size={24} style={{ marginRight: '0.5rem' }} /> Jugar Misión
      </button>

      <button className="btn btn-glass" onClick={onProgress} style={{ width: '100%', maxWidth: '300px' }}>
        <Activity size={24} style={{ marginRight: '0.5rem' }} /> Mi progreso
      </button>

      <button className="btn btn-glass" onClick={onSettings} style={{ width: '100%', maxWidth: '300px' }}>
        <Settings size={24} style={{ marginRight: '0.5rem' }} /> Ajustes
      </button>

      {(canInstall || isInstalled) && (
        <div className="card" style={{ width: '100%', maxWidth: '360px', padding: '1rem 1.25rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '0.35rem' }}>
            {isInstalled ? 'App instalada' : 'Instala Focusator'}
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginBottom: '0.85rem' }}>
            {isInstalled ? 'La experiencia ya puede abrirse como app independiente.' : 'Añádela a tu dispositivo para abrirla como una aplicación nativa.'}
          </p>
          <button
            className={isInstalled ? 'btn btn-secondary' : 'btn btn-primary'}
            onClick={onInstall}
            disabled={isInstalled}
            style={{ width: '100%' }}
          >
            {isInstalled ? <CheckCircle size={20} style={{ marginRight: '0.5rem' }} /> : <Download size={20} style={{ marginRight: '0.5rem' }} />}
            {isInstalled ? 'Instalada' : 'Instalar app'}
          </button>
        </div>
      )}

      {showIosInstallHint && (
        <div className="card" style={{ width: '100%', maxWidth: '360px', padding: '1rem 1.25rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '0.35rem' }}>
            Instalar en iPhone o iPad
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
            Abre el menú Compartir de Safari y elige <strong>Añadir a pantalla de inicio</strong> para instalar Focusator.
          </p>
        </div>
      )}
    </div>
  );
}

function ScreenSettings({ isCalmMode, setIsCalmMode, isLargeText, setIsLargeText, missionLength, setMissionLength, theme, setTheme, onResetStats }) {
  return (
    <div className="flex-col gap-12" style={{ flex: 1, paddingTop: '1rem', minHeight: 0, overflowY: 'auto' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        <h2 style={{ fontSize: '2rem', color: 'var(--color-primary)', marginBottom: '0.25rem', lineHeight: '1' }}>Ajustes</h2>
        <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>Personaliza tu experiencia.</p>
      </div>

      <div className="flex-col gap-8" style={{ margin: '0' }}>
        
        {/* Theme Settings */}
        <div className="card flex items-center justify-between" style={{ padding: '0.75rem 1rem' }}>
          <div>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>Tema Visual</p>
            <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>Espacio u Observatorio</p>
          </div>
          <button 
            className={`btn ${theme === 'light' ? 'btn-secondary' : 'btn-glass'}`} 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'CLARO' : 'OSCURO'}
          </button>
        </div>

        {/* Calm Mode */}
        <div className="card flex items-center justify-between" style={{ padding: '0.75rem 1rem' }}>
          <div>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>Modo Calma</p>
            <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>Ocultar el reloj en los retos</p>
          </div>
          <button 
            className={`btn ${isCalmMode ? 'btn-secondary' : 'btn-glass'}`} 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => setIsCalmMode(!isCalmMode)}
          >
            {isCalmMode ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Large Text */}
        <div className="card flex items-center justify-between" style={{ padding: '0.75rem 1rem' }}>
          <div>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>Texto Grande</p>
            <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>Aumentar el tamaño de letra</p>
          </div>
          <button 
            className={`btn ${isLargeText ? 'btn-secondary' : 'btn-glass'}`} 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => setIsLargeText(!isLargeText)}
          >
            {isLargeText ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Mission Length */}
        <div className="card flex-col gap-8" style={{ padding: '0.75rem 1rem' }}>
          <div>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>Duración de la Misión</p>
            <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>Elige cuántos retos quieres por cada misión</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button 
              className={`btn ${missionLength === 'short' ? 'btn-secondary' : 'btn-glass'}`} 
              style={{ padding: '0.5rem', fontSize: '0.875rem' }}
              onClick={() => setMissionLength('short')}
            >
              Corta <br/><small>(3)</small>
            </button>
            <button 
              className={`btn ${missionLength === 'normal' ? 'btn-secondary' : 'btn-glass'}`} 
              style={{ padding: '0.5rem', fontSize: '0.875rem' }}
              onClick={() => setMissionLength('normal')}
            >
              Normal <br/><small>(7)</small>
            </button>
            <button 
              className={`btn ${missionLength === 'long' ? 'btn-secondary' : 'btn-glass'}`} 
              style={{ padding: '0.5rem', fontSize: '0.875rem' }}
              onClick={() => setMissionLength('long')}
            >
              Larga <br/><small>(15)</small>
            </button>
          </div>
        </div>

        {/* Reset Stats */}
        <div className="card" style={{ padding: '0.75rem 1rem', marginTop: '0.5rem', border: '1px solid rgba(251, 113, 133, 0.2)' }}>
          <div>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#fb7185' }}>Borrar Progreso</p>
            <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Elimina tus rachas, misiones y estadísticas de forma permanente.</p>
          </div>
          <button 
            className="btn" 
            style={{ padding: '0.5rem 1rem', width: '100%', backgroundColor: 'transparent', border: '2px solid #fb7185', color: '#fb7185' }}
            onClick={onResetStats}
          >
            Resetear Todo
          </button>
        </div>

      </div>
    </div>
  );
}

function ScreenProgress({ streak, bestStreak, missionsCount, totalChallenges, challengeStats, todayChallenges }) {
  const challengeLabels = {
    emparejar: { name: 'Emparejar', icon: '🔗', color: 'var(--color-primary)' },
    ordenar: { name: 'Ordenar', icon: '📊', color: 'var(--color-secondary)' },
    pregunta: { name: 'Pregunta', icon: '❓', color: 'var(--color-tertiary)' },
    radar: { name: 'Radar', icon: '🎯', color: '#fb7185' },
    combo: { name: 'Combo', icon: '⚡', color: '#fbbf24' },
    memoria: { name: 'Memoria', icon: '🧠', color: '#34d399' },
    contar: { name: 'Contar', icon: '🔢', color: '#818cf8' },
    gonogo: { name: 'Control', icon: '🛑', color: '#f87171' },
    stroop: { name: 'Stroop', icon: '🤯', color: '#c084fc' },
    secuencia: { name: 'Secuencia', icon: '⭐', color: '#60a5fa' },
  };

  const maxStat = Math.max(1, ...Object.values(challengeStats));

  // Level system
  const level = Math.floor(missionsCount / 3) + 1;
  const levelProgress = ((missionsCount % 3) / 3) * 100;
  const levelNames = ['Cadete', 'Explorador', 'Navegante', 'Capitán', 'Comandante', 'Almirante', 'Leyenda Estelar'];
  const currentLevelName = levelNames[Math.min(level - 1, levelNames.length - 1)];

  return (
    <div className="flex-col gap-12" style={{ flex: 1, paddingTop: '1rem', overflowY: 'auto', minHeight: 0 }}>
      
      <h2 style={{ fontSize: '2rem', color: 'var(--color-primary)', textAlign: 'center' }}>Tu Historial</h2>

      {/* Level Banner */}
      <div className="card" style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginBottom: '0.25rem' }}>Rango Actual</p>
        <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--color-primary)', lineHeight: '1' }}>🎖️ {currentLevelName}</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', margin: '0.25rem 0 0.5rem 0' }}>Nivel {level}</p>
        <div style={{ height: '6px', background: 'var(--color-surface-container)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${levelProgress}%`, background: 'var(--color-primary)', transition: 'width 0.5s ease' }}></div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
        <div className="card text-center" style={{ padding: '0.5rem' }}>
          <Zap size={20} color="var(--color-secondary)" style={{ margin: '0 auto 0.25rem' }} />
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-secondary)', lineHeight: 1 }}>{streak}</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>Racha</p>
        </div>
        <div className="card text-center" style={{ padding: '0.5rem' }}>
          <Trophy size={20} color="var(--color-primary)" style={{ margin: '0 auto 0.25rem' }} />
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)', lineHeight: 1 }}>{bestStreak}</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>Mejor</p>
        </div>
        <div className="card text-center" style={{ padding: '0.5rem' }}>
          <Star size={20} color="var(--color-tertiary)" style={{ margin: '0 auto 0.25rem' }} />
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-tertiary)', lineHeight: 1 }}>{missionsCount}</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>Misiones</p>
        </div>
        <div className="card text-center" style={{ padding: '0.5rem' }}>
          <Target size={20} color="#fb7185" style={{ margin: '0 auto 0.25rem' }} />
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fb7185', lineHeight: 1 }}>{totalChallenges}</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>Retos</p>
        </div>
      </div>

      {/* Today */}
      <div className="card flex items-center gap-16" style={{ padding: '0.75rem 1rem' }}>
        <Clock size={24} color="var(--color-secondary)" />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '1rem', fontWeight: 'bold' }}>Hoy</p>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>{todayChallenges} retos completados</p>
        </div>
        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>{todayChallenges > 0 ? '🔥' : '💤'}</p>
      </div>

      {/* Challenge Breakdown */}
      <div className="card" style={{ padding: '1rem' }}>
        <div className="flex items-center gap-12" style={{ marginBottom: '0.5rem' }}>
          <TrendingUp size={20} color="var(--color-primary)" />
          <p style={{ fontSize: '1rem', fontWeight: 'bold' }}>Desglose por Tipo</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1rem' }}>
          {Object.entries(challengeLabels).map(([key, meta]) => {
            const count = challengeStats[key] || 0;
            const pct = (count / maxStat) * 100;
            return (
              <div key={key}>
                <div className="flex items-center justify-between" style={{ marginBottom: '0.125rem' }}>
                  <span style={{ fontSize: '0.75rem' }}>{meta.icon} {meta.name}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: meta.color }}>{count}</span>
                </div>
                <div style={{ height: '4px', background: 'var(--color-surface-container)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: meta.color, transition: 'width 0.4s ease', minWidth: count > 0 ? '4px' : '0' }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ScreenMissionBrief({ mission }) {
  return (
    <div className="flex-col items-center gap-24" style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '1rem 0 2rem 0', width: '100%' }}>
      
      <h2 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', textAlign: 'center' }}>Siguiente Misión</h2>
      
      <div className="card" style={{ width: '100%', maxWidth: '800px', padding: '1.5rem' }}>
        <p style={{ fontSize: '1.375rem', lineHeight: '1.4', textAlign: 'center', fontWeight: 'bold' }}>{mission.title}</p>
      </div>

      <div className="flex-col gap-16" style={{ width: '100%', maxWidth: '800px' }}>
        {mission.challenges.map((c, i) => (
          <div key={c.id} className="card card-interactive flex items-center gap-16" style={{ padding: '1.25rem' }}>
            <div style={{
              width: '40px', height: '40px', flexShrink: 0, 
              borderRadius: '50%', backgroundColor: 'var(--color-surface-variant)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--color-secondary)'
            }}>
              {i + 1}
            </div>
            <span style={{ fontSize: '1.25rem' }}>{c.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenChallenge({ challenge, onComplete, isCalmMode }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimeUp, setIsTimeUp] = useState(false);

  useEffect(() => {
    if (isCalmMode || isTimeUp) return; // Don't even run the tick logic if calm mode is on, or if time is up
    
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          setIsTimeUp(true);
          return 0; // Trigger time up screen
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isCalmMode, isTimeUp]);

  const renderGame = () => {
    switch (challenge.type) {
      case 'emparejar':
        return <ChallengeEmparejar challenge={challenge} onComplete={onComplete} />;
      case 'ordenar':
        return <ChallengeOrdenar challenge={challenge} onComplete={onComplete} />;
      case 'pregunta':
        return <ChallengePregunta challenge={challenge} onComplete={onComplete} />;
      case 'radar':
        return <ChallengeRadar challenge={challenge} onComplete={onComplete} />;
      case 'combo':
        return <ChallengeCombo challenge={challenge} onComplete={onComplete} />;
      case 'memoria':
        return <ChallengeMemoria challenge={challenge} onComplete={onComplete} />;
      case 'contar':
        return <ChallengeContar challenge={challenge} onComplete={onComplete} />;
      case 'gonogo':
        return <ChallengeGoNoGo challenge={challenge} onComplete={onComplete} />;
      case 'stroop':
        return <ChallengeStroop challenge={challenge} onComplete={onComplete} />;
      case 'secuencia':
        return <ChallengeSecuencia challenge={challenge} onComplete={onComplete} />;
      default:
        return <p>Reto desconocido</p>;
    }
  };

  if (isTimeUp) {
    return (
      <div className="flex-col gap-24 items-center justify-center" style={{ flex: 1, padding: '1rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', color: 'var(--color-error)' }}>¡Tiempo agotado!</h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-on-surface-variant)' }}>No pasa nada, respira hondo e inténtalo de nuevo.</p>
        <button 
          className="btn btn-secondary" 
          onClick={() => {
            setTimeLeft(60);
            setIsTimeUp(false);
          }} 
          style={{ marginTop: '2rem' }}
        >
          <RotateCcw size={24} style={{ marginRight: '0.5rem' }} /> Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="flex-col gap-24" style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
      {isCalmMode && (
        <div className="flex justify-start w-full">
          <span style={{ color: 'var(--color-secondary)', fontStyle: 'italic', fontSize: '0.9rem' }}>Modo Calma Activo</span>
        </div>
      )}
      
      {/* Timer Bar */}
      {!isCalmMode && (
        <div className="flex items-center justify-between gap-12" style={{ padding: '0.5rem 0' }}>
          <span style={{ fontSize: '1.125rem', color: 'var(--color-on-surface-variant)' }}>Tiempo:</span>
          <div style={{ flex: 1, height: '12px', background: 'var(--color-surface-container)', borderRadius: '6px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(timeLeft / 60) * 100}%`, background: 'var(--color-secondary)', transition: 'width 1s linear' }}></div>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--color-secondary)', minWidth: '40px', textAlign: 'right' }}>
            0:{timeLeft.toString().padStart(2, '0')}
          </span>
        </div>
      )}

      <div className="card-challenge flex-col items-center justify-center" style={{ flex: 1, minHeight: 0, padding: '1rem', overflowY: 'auto' }}>
        {renderGame()}
      </div>
    </div>
  );
}

function ScreenFeedback() {
  return (
    <div className="flex-col items-center justify-center gap-24" style={{ flex: 1, textAlign: 'center', minHeight: 0, overflowY: 'auto' }}>
      
      <div style={{ color: 'var(--color-secondary)', marginBottom: '1rem' }}>
        <CheckCircle size={80} />
      </div>
      <h2 style={{ fontSize: '2.5rem', color: 'var(--color-secondary)' }}>¡Bien hecho!</h2>
      <p style={{ fontSize: '1.25rem' }}>Has completado este pequeño paso.</p>
    </div>
  );
}

function ScreenRest({ onNext }) {
  const [timeLeft, setTimeLeft] = useState(25);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          onNext();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <div className="flex-col items-center justify-center gap-24" style={{ flex: 1, textAlign: 'center', minHeight: 0, overflowY: 'auto' }}>

      <h2 style={{ fontSize: '2rem', color: 'var(--color-tertiary)' }}>Pausa Inteligente</h2>
      <p style={{ fontSize: '1.25rem', color: 'var(--color-on-surface-variant)' }}>Relaja la vista y estira los hombros...</p>
      
      <div style={{ 
        width: '200px', height: '200px', 
        borderRadius: '50%', 
        background: 'var(--color-surface-container)',
        border: '6px solid var(--color-tertiary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '2rem 0',
        animation: 'pulse 5s infinite ease-in-out'
      }}>
        <span style={{ fontSize: '3rem', color: 'var(--color-on-surface)', fontFamily: 'var(--font-display)' }}>
          {timeLeft}
        </span>
      </div>
    </div>
  );
}

function ScreenReward({ streak, onHome }) {
  return (
    <div className="flex-col items-center justify-center gap-24" style={{ flex: 1, textAlign: 'center' }}>
      <div style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>
        <Star size={80} fill="currentColor" />
      </div>
      <h2 style={{ fontSize: '3rem', color: 'var(--color-primary)' }}>¡Misión <br/> Completada!</h2>
      <p style={{ fontSize: '1.25rem' }}>Recuperaste 1 núcleo de energía.</p>
      
      <div className="card" style={{ padding: '1.5rem', margin: '2rem 0', minWidth: '250px' }}>
        <p style={{ fontSize: '1rem', color: 'var(--color-on-surface-variant)' }}>Cadena de enfoque:</p>
        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>{streak} retos</p>
      </div>
      
      <button className="btn btn-primary" onClick={onHome}>
        <RotateCcw size={24} style={{ marginRight: '0.5rem' }} /> Volver al Inicio
      </button>
    </div>
  );
}
