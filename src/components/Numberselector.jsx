import React from 'react';
import styled from 'styled-components';

const Numberselector = ({ selectedNumber, setSelectedNumber }) => {
  const arrNumber = [1, 2, 3, 4, 5, 6];

  return (
    <div style={{ display: 'flex' }}>
      {arrNumber.map((value, i) => (
        <Box
          key={i}
          onClick={() => setSelectedNumber(value)}
          isSelected={selectedNumber === value}
        >
          {value}
        </Box>
      ))}
      <p style={{ marginLeft: '20px', fontSize: '30px' }}>
        Selected: {selectedNumber || 'None'}
      </p>
    </div>
  );
};

export default Numberselector;

const Box = styled.div`
  width: 72px;
  height: 72px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  margin: 10px;
  cursor: pointer;
  background-color: ${(props) => (props.isSelected ? 'black' : 'white')};
  color: ${(props) => (props.isSelected ? 'white' : 'black')};
`;
