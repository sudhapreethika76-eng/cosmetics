import React from 'react';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Iridescence from './components/Iridescence';

import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {

  return (
    <>
      <Iridescence color={[0.5, 0.6, 0.8]} speed={1.0} amplitude={0.1} mouseReact={true} />
      <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        
       
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
