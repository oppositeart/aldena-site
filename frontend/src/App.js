// Styles
import "./App.css";

import React from "react";
import Header from "./components/Header/Header";
import Exhibition from "./components/Exhibition/Exhibition";
import ModalContainer from "./components/common/Modal/ModalContainer";

function App() {
  return (
    <div className="app-wrapper">
        <Header btnRequestLink={"#request"} btnExploreLink={"#explore"} />
        <Exhibition />
        <ModalContainer />
    </div>
  );
}

export default App;
