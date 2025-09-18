import React, { useState, useRef, useEffect } from 'react';
import './Main.css';
import { assets } from '../../assets/assets.js';
import axios from 'axios';

const Main = ({ resetSignal }) => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const responseRef = useRef();

  const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [response]);

  // Reset conversation when new chat is triggered
  useEffect(() => {
    setQuestion("");
    setResponse("");
    setError("");
  }, [resetSignal]);

  const handleSend = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: question }
          ],
          temperature: 0.7
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${GROQ_API_KEY}`
          }
        }
      );

      setResponse(res.data.choices[0].message.content);
      setQuestion("");
    } catch (err) {
      console.error("API Error:", err.response?.data || err.message);
      setError(err.response?.data?.error?.message || "Failed to get response");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className='main'>
      <div className="nav">
        <p>AI Assistant</p>
        <img src={assets.user_icon} alt='user profile' className='user-icon' />
      </div>

      <div className="main-container">
        {!response && (
          <div className="greet">
            <p><span>Hello, User</span></p>
            <p>How can I help you today?</p>
          </div>
        )}

        {!response ? (
          <div className="cards">
            <div className="card" onClick={() => setQuestion("Suggest some beautiful places for my upcoming trip")}>
              <p>Suggest some beautiful places for my upcoming trip</p>
              <img src={assets.compass_icon} alt='travel suggestions' className='card-icon' />
            </div>
            <div className="card" onClick={() => setQuestion("Briefly summarize this concept: Urban Planning")}>
              <p>Briefly summarize this concept: Urban Planning</p>
              <img src={assets.bulb_icon} alt='concept explanation' className='card-icon' />
            </div>
            <div className="card" onClick={() => setQuestion("Brainstorm team bonding activities for our work retreat")}>
              <p>Brainstorm team bonding activities for our work retreat</p>
              <img src={assets.message_icon} alt='team activities' className='card-icon' />
            </div>
            <div className="card" onClick={() => setQuestion("Improve the readability of the following code")}>
              <p>Improve the readability of the following code</p>
              <img src={assets.code_icon} alt='code improvement' className='card-icon' />
            </div>
          </div>
        ) : (
          <div className="response-box" ref={responseRef}>
            <h2>AI Assistant Says:</h2>
            {response.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <textarea
              className="prompt-input"
              value={question}
              placeholder="Ask me anything..."
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <div>
              <img src={assets.gallery_icon} alt="attach file" />
              <img src={assets.mic_icon} alt="voice input" />
              <img 
                onClick={handleSend} 
                src={assets.send_icon} 
                alt="send" 
              />
            </div>
          </div>
          {isLoading && <p className="loading">Fetching response...</p>}
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Main;
