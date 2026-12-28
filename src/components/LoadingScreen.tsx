import './LoadingScreen.css';

interface LoadingScreenProps {
  progress: number; // 0..1
  isVisible: boolean;
  label: string;
}

export function LoadingScreen({ progress, isVisible, label }: LoadingScreenProps) {
  const percent = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <div
      className={`loading-screen ${isVisible ? 'loading-screen--visible' : 'loading-screen--hidden'}`}
      aria-hidden={!isVisible}
      role="status"
      aria-live="polite"
    >
      <div className="loading-screen__orb loading-screen__orb--pink" />
      <div className="loading-screen__orb loading-screen__orb--green" />

      <div className="loading-screen__card glass-panel">
        <p className="loading-screen__label">{label}</p>
        <div className="loading-screen__track" aria-hidden="true">
          <div
            className="loading-screen__fill"
            style={{ transform: `scaleX(${Math.max(0.03, progress)})` }}
          />
        </div>
        <p className="loading-screen__percent">{percent}%</p>
      </div>
    </div>
  );
}
