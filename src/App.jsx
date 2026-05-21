import React, { useState } from "react";
import "./App.css";
import Visualizer from "./components/Visualizer";

function App() {
  const [reset , setReset] = useState(false);
  const [trigger, setTrigger] = useState(false);
  const [infoLeft, setInfoLeft] = useState({});
  const [infoRight, setInfoRight] = useState({});

  const handleCompare = () => {
    setTrigger((prev) => !prev);
  };

  const resett = () => {
    setReset((prev) => !prev);
  };

  return (
    <div className="main">
      <div className="arrow" id="ll"></div>
      <div className="arrow" id="rr"></div>
      <div className="arrow" id="ld"></div>
      <div className="arrow" id="rd"></div>
      <h1 className="heading">
        A tool to visualize, compare, and analyze sorting algorithms in real-time
      </h1>

      <div className="visualizers">
        <Visualizer triggerSort={trigger} setInfo={setInfoLeft} resett={reset}/>

        <Visualizer triggerSort={trigger} setInfo={setInfoRight} resett={reset}/>
      </div>

      <div className="infobox" id="l">
        {infoLeft.name && (
          <>
            <h2>{infoLeft.name}</h2>
            <p><strong>Time Complexity:</strong> {infoLeft.time}</p>
            <p><strong>Best Case Use:</strong> {infoLeft.best}</p>
            <p><strong>Disadvantages:</strong> {infoLeft.disadvantages}</p>
          </>
        )}
      </div>
      <div className="infobox" id="r">
        {infoRight.name && (
          <>
            <h2>{infoRight.name}</h2>
            <p><strong>Time Complexity:</strong> {infoRight.time}</p>
            <p><strong>Best Case Use:</strong> {infoRight.best}</p>
            <p><strong>Disadvantages:</strong> {infoRight.disadvantages}</p>
          </>
        )}
      </div>

      <button className="compare" onClick={handleCompare}>
        COMPARE
      </button>
      <button onClick={resett}>Reset</button>
    </div>
  );
}

export default App;
