import React, { useState, useEffect } from 'react';


const App = () => {

  const [second, setSecond] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {

    let timerId;

    if (isRunning) {

      timerId = setInterval(() => {
        setSecond(prev => prev + 1);
      }, 1000);

    }

    return () => {
      clearInterval(timerId);
    };

  }, [isRunning]);

  // Start Timer
  const startTimer = () => {
    setIsRunning(true);
  };

  // Stop Timer
  const stopTimer = () => {
    setIsRunning(false);
  };

  // Reset Timer
  const resetTimer = () => {
    setIsRunning(false);
    setSecond(0);
  };

  return (
    <div>
      <h2>Timer Example</h2>

      <h1>{second} Seconds</h1>

      <button onClick={startTimer} disabled={isRunning}>
        Start
      </button>

      <button onClick={stopTimer}>
        Stop
      </button>

      <button onClick={resetTimer}>
        Reset
      </button>

    </div>
  );
};

export default App;