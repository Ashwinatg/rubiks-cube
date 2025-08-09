import React, { useState } from 'react';
import RubiksCube from './components/RubiksCube';
import './App.css';

function App() {
  const [status, setStatus] = useState('Ready');

  const handleScramble = () => {
    setStatus('Cube scrambled!');
    setTimeout(() => setStatus('Ready'), 2000);
  };

  const handleSolve = () => {
    setStatus('Cube solved!');
    setTimeout(() => setStatus('Ready'), 2000);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Interactive Rubik's Cube</h1>
        <p className="status">{status}</p>
      </header>
      
      <main className="cube-container">
        <RubiksCube onScramble={handleScramble} onSolve={handleSolve} />
      </main>

      <footer className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>Use mouse to rotate the view around the cube</li>
          <li>Scroll to zoom in/out</li>
          <li>Click "Scramble" to randomize the cube</li>
          <li>Click "Solve" to return to solved state</li>
        </ul>
      </footer>
    </div>
  );
}

export default App;
