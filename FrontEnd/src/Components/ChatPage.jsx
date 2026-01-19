import React, { useEffect } from 'react'
import { MdSend, MdAttachFile} from "react-icons/md";
import { useState, useRef } from 'react';
import useChatContext from '../Context/ChatContext';
import { baseURL } from '../Config/AxiosHelper'; 
import toast from 'react-hot-toast';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { useNavigate } from 'react-router-dom';

const ChatPage = () => {

    const {roomId, setRoomId, currentUser, setCurrentUser, connected, setConnected} = useChatContext();

    const[messages, setMessages] = useState([
        {sender:"Alice", content:"Hello!"},
        {sender:"Bob", content:"Hi threre!"},
        {sender:"Alice", content:"How are you?"},
        {sender:"Bob", content:"I'm good, thanks! And you?"},
        {sender:"Alice", content:"Doing well, thank you!"},
        {sender:"Bob", content:"Great to hear!"},
        {sender:"Alice", content:"What are you up to today?"},
        {sender:"Bob", content:"Just working on some projects."},
        {sender:"Alice", content:"Sounds interesting!"},
        {sender:"Bob", content:"Yeah, it's been fun so far."},
        {sender:"Alice", content:"Let's catch up later."},
        {sender:"Bob", content:"Sure thing! Talk to you soon."}
    ]);

    const[input, setInput] = useState("");
    const inputRef = useRef(null);
    const chatBoxRef = useRef(null);
    const[stompClient, setStompClient] = useState(null); 
    const[CurrentUsername, setCurrentUsername] = useState("Alice");

    const navigate = useNavigate();
    useEffect(() => {
        if (!connected) {
        navigate("/");
        }
    }, [connected, roomId, currentUser]);

     useEffect(() => {
    const connectWebSocket = () => {
      ///SockJS
      const sock = new SockJS(`${baseURL}/chat`);
      const client = Stomp.over(sock);

      client.connect({}, () => {
        setStompClient(client);

        toast.success("connected");

        client.subscribe(`/topic/room/${roomId}`, (message) => {
          console.log(message);

          const newMessage = JSON.parse(message.body);

          setMessages((prev) => [...prev, newMessage]);

          //rest of the work after success receiving the message
        });
      });
    };

    if (connected) {
      connectWebSocket();
    }

    //stomp client
  }, [roomId]);


  useEffect(() => {
    async function loadMessages() {
      try {
        const messages = await getMessagess(roomId);
        // console.log(messages);
        setMessages(messages);
      } catch (error) {}
    }
    if (connected) {
      loadMessages();
    }
  }, []);



  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scroll({
        top: chatBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);  

const sendMessage = async () => {
    if (stompClient && connected && input.trim()) {
      console.log(input);

      const message = {
        sender: currentUser,
        content: input,
        roomId: roomId,
      };

      stompClient.send(
        `/app/sendMessage/${roomId}`,
        {},
        JSON.stringify(message)
      );
      setInput("");
    }
};


   return (
    <div>
        <header className="dark:border-gray-700  fixed w-full dark:bg-gray-900 py-5 shadow flex justify-around items-center">
            {/* room name container */}
            <div>
            <h1 className="text-xl font-semibold">
                Room : 12345
            </h1>
            </div>

            {/* username container */}
            <div>
            <h1 className="text-xl font-semibold">
                User: Arpit Patel caption
            </h1>
            </div>

            {/* button: leave room */} 
            <div>
            <button className="dark:bg-red-500 dark:hover:bg-red-700 px-3 py-2 rounded-full">
                Leave Room
            </button>
            </div>
        </header>

        <main className='py-20 w-2/3 dark:bg-slate-600 mx-auto h-screen overflow-auto'>
            {messages.map((message, index)=>(
                <div key={index}>
                  <div className={`my-2 flex ${message.sender===CurrentUsername?"justify-end":"justify-start"}`}>
                    <div className="inline-block max-w-[70%] rounded-2xl bg-slate-800 px-4 py-2 shadow">
                        <p className="text-xs font-semibold text-gray-300 mb-1">
                            {message.sender}
                        </p>
                        <p className="text-sm text-white">
                            {message.content}
                        </p>
                    </div>
                  </div>
                </div> 
            ))}
        </main>

        <div className=" fixed bottom-4 w-full h-16 ">
            <div className="h-full  pr-10 gap-4 flex items-center justify-between rounded-full w-1/2 mx-auto dark:bg-gray-900">
                <input
                    onChange={(e) => {
                        setInput(e.target.value);
                    }}
                    type="text"
                    placeholder="Type your message here..."
                    className=" w-full  dark:border-gray-600 b dark:bg-gray-800  px-5 py-2 rounded-full h-full focus:outline-none  "
                />

                <div className="flex gap-1">
                    <button className="dark:bg-green-600 h-10 w-10  flex   justify-center items-center rounded-full">
                        <MdAttachFile size={20} />
                    </button>
                    <button 
                    onClick={sendMessage}
                    className="dark:bg-green-600 h-10 w-10  flex   justify-center items-center rounded-full">
                        <MdSend size={20} />
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ChatPage
