import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// import your pages/components
import About from './About'
import Home from './home'
import Other from './Other'
import App from './App'
import JoinCreateChat from './Components/JoinCreateChat'
import ChatPage from './Components/ChatPage'
import { ChatProvider } from './Context/ChatContext'

const Approutes = () => {
  return (
    <ChatProvider>
       <BrowserRouter> 
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/joinCreateChat" element={<JoinCreateChat/>} />
            <Route path="/chatePage" element={<ChatPage/>} />
            <Route path="/about" element={<About />} />
            <Route path="/app" element={<App />} />
            <Route path="*" element={<Other/>} />
          </Routes>
      </BrowserRouter>
    </ChatProvider>
  )
}

export default Approutes 
