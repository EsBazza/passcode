import { useState } from 'react';
import './App.css';

function Screen({ text }) {
  return (
    <div className="locker-screen">
      <div className="screen-text">{text}</div>
    </div>
  );
}

function PadButton({ label, onClick, variant }) {
  return (
    <button 
      className={`pad-btn ${variant ? `btn-${variant}` : ''}`} 
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function App() {
  const [pin, setPin] = useState("1234567890");
  const [num, setNum] = useState(""); // Changed to empty string for cleaner handling
  const [disp, setDisp] = useState("ENTER CODE");
  const [changePinState, setChangePinState] = useState(0);

  const numberClickHandler = (val) => {
    const newNum = num + val;
    if (newNum.length <= 12) {
      setNum(newNum);
      setDisp(newNum);
    }
  };

  const enterClickHandler = () => {    
    if (changePinState === 0) {
      setDisp(num === pin ? "OPEN" : "LOCKED");
    } else if (changePinState === 1) {
      if(num === pin) {
        setDisp("ENTER NEW CODE");
        setChangePinState(2);
      } else {
        setDisp("INVALID CODE");
        setChangePinState(0);
      }
    } else if (changePinState === 2) {
      if(num.length >= 8) {
        setPin(num);
        setDisp("SUCCESSFUL");
        setChangePinState(0);
      } else {
        setDisp("MIN 8 DIGITS");
      }
    }
    setNum("");
  };

  return ( 
    <div className="locker-wrapper">
      <div className="locker-container">
        <Screen text={disp}/>
        
        <div className="buttons-grid">
          {[7, 8, 9, 4, 5, 6, 1, 2, 3].map(d => (
            <PadButton key={d} label={d} onClick={() => numberClickHandler(d.toString())}/>
          ))}
          
          <PadButton label="RESET" variant="danger" onClick={() => {setNum(""); setDisp("ENTER CODE"); setChangePinState(0);}}/>
          <PadButton label="0" onClick={() => numberClickHandler("0")}/>
          <PadButton label="ENTER" variant="success" onClick={enterClickHandler}/>
          
          <PadButton label="NAME" variant="info" onClick={() => {setNum(""); setDisp("Amaro Juno Alonzo");}}/>
          <PadButton label="SUBJ" variant="info" onClick={() => {setNum(""); setDisp("C-PEITEL3");}}/>
          <PadButton label="PIN" variant="warning" onClick={() => {setNum(""); setDisp("CURRENT PIN?"); setChangePinState(1);}}/>
        </div>  
      </div>  
    </div>  
  );
}

export default App;