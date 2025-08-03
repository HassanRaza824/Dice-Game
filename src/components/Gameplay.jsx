import React, { useEffect, useState } from 'react';
import Totalscore from './Totalscore';
import Numberselector from './Numberselector';
import Roledice from './Roledice';
import styled from 'styled-components';

const Gameplay = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [error, setError] = useState('');
  const [gameResult, setGameResult] = useState('');
  const [resultType, setResultType] = useState('');
  const [showRules, setShowRules] = useState(false);

  const handleRoll = (diceNumber) => {
    if (selectedNumber === null) {
      setError('Please select a number!');
      return;
    }

    setError('');

    if (diceNumber === selectedNumber) {
      setScore((prev) => prev + selectedNumber);
    } else {
      setScore((prev) => prev - selectedNumber);
    }
  };

  const handleReset = () => {
    if (score > 0) {
      setGameResult(`You won! 🎉 Final Score: ${score}`);
      setResultType('win');
    } else if (score < 0) {
      setGameResult(`You lost 😞 Final Score: ${score}`);
      setResultType('lose');
    } else {
      setGameResult(`It's a draw 🤝 Final Score: ${score}`);
      setResultType('draw');
    }

    setScore(0);
    setSelectedNumber(null);
    setError('');
  };

  useEffect(() => {
    if (gameResult) {
      const timer = setTimeout(() => {
        setGameResult('');
        setResultType('');
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [gameResult]);

  return (
    <Main>
      <Header>
        <button onClick={() => setShowRules(!showRules)}>
          {showRules ? 'Hide Rules' : 'Show Rules'}
        </button>
      </Header>

      {showRules && (
        <RulesBox>
          <h3>🎲 Game Rules:</h3>
          <ul>
            <li>Select a number between 1 and 6.</li>
            <li>Click the dice to roll it.</li>
            <li>
              If the dice number matches your selected number, your score increases by that number.
            </li>
            <li>If it doesn't match, your score decreases by that number.</li>
            <li>Click "Reset Dice" to end the game and view your result.</li>
          </ul>
        </RulesBox>
      )}

      <FlexRow>
        <Totalscore score={score} />
        <Numberselector selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} />
      </FlexRow>

      {error && <ErrorText>{error}</ErrorText>}

      <Roledice onRoll={handleRoll} onReset={handleReset} />

      {gameResult && (
        <ResultBox result={resultType}>
          {gameResult}
          <div>
            <button onClick={() => setGameResult('')}>Play Again</button>
          </div>
        </ResultBox>
      )}
    </Main>
  );
};

export default Gameplay;

// Styled Components

const Main = styled.main`
  padding: 20px;
  @media (max-width: 600px) {
    padding: 10px;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 20px;

  button {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #444;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
`;

const RulesBox = styled.div`
  max-width: 600px;
  margin: 0 auto 30px auto;
  padding: 20px;
  background-color: #f0f8ff;
  border-left: 6px solid #0077cc;
  border-radius: 8px;

  h3 {
    margin-top: 0;
  }

  ul {
    padding-left: 20px;
    font-size: 16px;
  }

  li {
    margin-bottom: 10px;
  }

  @media (max-width: 600px) {
    padding: 10px;
    font-size: 14px;
  }
`;

const FlexRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 60px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 30px;
  }
`;

const ErrorText = styled.p`
  color: red;
  font-size: 18px;
  text-align: center;
  margin-top: 20px;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const ResultBox = styled.div`
  margin-top: 30px;
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  padding: 16px;
  border-radius: 10px;
  background-color: ${({ result }) =>
    result === 'win' ? '#d4edda' :
    result === 'lose' ? '#f8d7da' :
    '#e2e3e5'};
  color: ${({ result }) =>
    result === 'win' ? '#155724' :
    result === 'lose' ? '#721c24' :
    '#383d41'};

  button {
    margin-top: 10px;
    padding: 8px 16px;
    font-size: 16px;
    background-color: #333;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }

  @media (max-width: 600px) {
    font-size: 18px;
    padding: 12px;
  }
`;


