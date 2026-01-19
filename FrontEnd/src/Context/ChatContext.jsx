import { createContext, useContext, useState } from "react";

// 1. Create context OUTSIDE
const ChatContext = createContext();

// 2. Provider component
export const ChatProvider = ({ children }) => {
  const [roomId, setRoomId] = useState("");
  const [currentUser, setCurrentUser] = useState("");
  const [connected, setConnected] = useState(false);

  return (
    <ChatContext.Provider
      value={{
        roomId,
        setRoomId,
        currentUser,
        setCurrentUser,
        connected,
        setConnected,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

// 3. Custom hook
const useChatContext = () => useContext(ChatContext);
export default useChatContext;
