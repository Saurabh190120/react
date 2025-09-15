import React from 'react';
import Nav from './component/Nav';
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Signup from './users/Signup';
import Login from './users/Login';
import Footer from './component/Footer';
const App = () => {
  return (
    <>
    <Router>
      <Nav/>
      <Routes>
        <Route element={<Login/>} path='/'></Route>
        <Route element={<Signup/>} path='/signup'></Route>
        <Route ></Route>
        <Route></Route>
        <Route></Route>
       <Route></Route>
      </Routes>
      <Footer/>
    </Router>
    </>
  );
};

export default App;
