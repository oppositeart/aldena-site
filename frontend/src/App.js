import React from 'react';
import './App.css';
import Header from './components/Header/Header';

function App() {
  return (
    <div className="app-wrapper">
        <Header btnRequestLink={'#request'} btnExploreLink={'#explore'} />
        <Exhibition />
    </div>
  );
}

export default App;
