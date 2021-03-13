import React from "react";
import Header from "./components/Header/Header";
import Exhibition from "./components/Exhibition/Exhibition";
import ModalContainer from "./components/common/Modal/ModalContainer";
import About from "./components/About/About";
import Features from "./components/Features/Features";
import Portfolio from "./components/Portfolio/Protfolio";
import Contacts from "./components/Contacts/Contacts";
import Footer from './components/Footer/Footer';
import PhotoSwipeContainer from './components/common/PhotoSwipe/PhotoSwipeContainer';

function App() {
  return (
    <div className="app-wrapper">
        <Header btnRequestLink={"#request"} btnExploreLink={"#explore"} />
        <Exhibition />
        <About />
        <Features />
        <Portfolio />
        <Contacts />
        <Footer />

        {/* PhotoSwipeContainer to show image galleries */}
        <PhotoSwipeContainer />
        {/* ModalContainer should be in the bottom */}
        <ModalContainer />
    </div>
  );
}

export default App;
