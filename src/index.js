import React from "react";
import ReactDOM from "react-dom";
import Keypad from "./components/Keypad";
import EyesOnMe from "./components/EyesOnMe";

ReactDOM.render(
  <React.StrictMode>
    <div>
      <Keypad />
      <EyesOnMe />
    </div>
  </React.StrictMode>,
  document.getElementById("root")
);