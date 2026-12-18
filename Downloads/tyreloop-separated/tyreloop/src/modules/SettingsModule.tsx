import React from 'react';

interface SettingsModuleProps {
  demoMode: boolean;
  onToggleDemo: () => void;
  onResetAll: () => void;
}

export const SettingsModule: React.FC<SettingsModuleProps> = ({
  demoMode,
  onToggleDemo,
  onResetAll,
}) => (
  <div className="card">
    <h3>Demo data</h3>
    <p className="mut">
      All data in this prototype is simulated and resets when you reload the page.
    </p>
    <p>
      <button className="btn o" onClick={onToggleDemo}>
        {demoMode ? 'Turn demo mode off' : 'Turn demo mode on'}
      </button>{' '}
      <button className="btn o" onClick={onResetAll}>
        Reset all data
      </button>
    </p>
    <p className="sm mut">Signed in as GreenCycle Recyclers (demo). No real authentication.</p>
  </div>
);
