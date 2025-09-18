import React, { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Main from "./components/Main/Main.jsx";
import "./App.css";

const App = () => {
  const [resetSignal, setResetSignal] = useState(false);

  // Triggered by Sidebar "New Chat" button
  const handleNewChat = () => {
    setResetSignal(prev => !prev); // toggles reset signal
  };

  return (
    <div className="app">
      <Sidebar onNewChat={handleNewChat} />
      <Main resetSignal={resetSignal} />
    </div>
  );
};

export default App;
