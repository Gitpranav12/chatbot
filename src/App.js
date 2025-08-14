import React from "react";
import ChatBot from "./components/ChatBot";
import "./App.css";

function App() {
  return (
    <>
 
 <div className="App">
      {/* Overlay container */}
      <div className="overlay"></div>

      <div className="content">
        <h1>Stoic & Salamander AI Assistant</h1>
        <p>Welcome to our company chatbot!</p>
        <ChatBot />
      </div>
    </div>

    </>
  );
}

export default App;
