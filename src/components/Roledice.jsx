import React, { useState } from 'react';

const Roledice = ({ onRoll, onReset }) => {
  const [diceNumber, setDiceNumber] = useState(null);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {
    if (rolling) return;

    setRolling(true);

    let rollCount = 0;
    const interval = setInterval(() => {
      const randomNum = Math.floor(Math.random() * 6) + 1;
      setDiceNumber(randomNum);
      rollCount++;

      if (rollCount >= 10) {
        clearInterval(interval);
        setRolling(false);
        onRoll(randomNum); // 🧠 notify parent of result
      }
    }, 100);
  };

  const resetDice = () => {
    setDiceNumber(null);
    setRolling(false);
    onReset(); // 🧠 reset score & selected number
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <p style={{ fontSize: '20px', marginBottom: '20px' }}>Click on Dice To Play</p>

      <div onClick={rollDice} style={{ cursor: 'pointer', display: 'inline-block' }}>
        <img
          src={`/images/dice_${diceNumber || 1}.png`}
          alt={`dice ${diceNumber || 1}`}
          style={{ width: '120px', height: '120px' }}
        />
      </div>

      <br />

      <button
        onClick={resetDice}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '6px',
        }}
      >
        Reset Dice
      </button>
    </div>
  );
};

export default Roledice;
