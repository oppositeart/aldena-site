// Styles
import "./App.css";

import React from "react";
import Header from "./components/Header/Header";
import Exhibition from "./components/Exhibition/Exhibition";
import ModalContainer from "./components/common/Modal/ModalContainer";
import About from "./components/About/About";
import Features from "./components/Features/Features";
import Portfolio from "./components/Portfolio/Protfolio";

function App() {
  return (
    <div className="app-wrapper">
        <Header btnRequestLink={"#request"} btnExploreLink={"#explore"} />
        <Exhibition />
        <About />
        <Features />
        <Portfolio />

        {/* ModalContainer should be in the bottom */}
        <ModalContainer />
    </div>
  );
}

export default App;
