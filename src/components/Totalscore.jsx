import React from 'react';
import styled from 'styled-components';

const Totalscore = ({ score }) => {
  return (
    <Scorecontainer>
      <h1>{score}</h1>
      <p>Total Score</p>
    </Scorecontainer>
  );
};

export default Totalscore;

const Scorecontainer = styled.div`
  max-width: 200px;
  text-align: center;
  margin-left:30px;

  h1 {
    font-size: 80px;
    
  }

  p {
    font-weight: 100px;
    font-size: 24px;
  }
`;
