import React from 'react'
import styled from "styled-components"

const Startgame = ({toogle}) => {
  return (
    <Container> <div>
        <img src="/images/dice.png" alt="dice image" /></div> 
    <div  className='heading'>
        <h1>DICE GAME</h1>
        <Button onClick={toogle}>Play now</Button>
    </div>
    
    
    
    </Container>
    
  )
}

export default Startgame;
const Container = styled.div`
max-width:1180px;
height: 100vh;
display: flex;
margin: 0 auto;
align-items: center;
.heading h1{
    font-size:69px;
    white-space:nowrap;
}
`
const Button= styled.button`

color: white;
padding:10px 18px;
width: 220px;

background:#000000;
border-radius:5px;
border: none;
&:hover{
    background-color: #d25353;
}

    
`
