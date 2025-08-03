
import { useState } from "react";
import Startgame from "./components/Startgame";
import Gameplay from "./components/Gameplay";





function App() {
  const [isstartgame,setIsstartgame]=useState(false);
  const togglebtn=()=>{
    setIsstartgame((prev)=>!prev);
  }
  ;
  

  return (
  <>
  {isstartgame?<Gameplay/>:<Startgame toogle={togglebtn}/>}
  
  
  
  
  </>
    
  );
}

export default App;
