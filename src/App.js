import React from "react";
import Header from "./Components/Header";
import Item from "./Components/Item";
import Button from "./Components/Button";
import "./style.css";
import Counter from "./Components/Counter";

const App = () => {
  return (
  <div className="container">
    <Header/>
    <Counter />
    <Item text="Eat"/>
    <Item text="Sleep"/>
    <Item text="Code"/>
    <Item text="Drive"/>
    <Item text="Repeat All"/>
    <Button/>
  </div>
  );
};

export default App;
