import { useState } from 'react'
import toast from 'react-hot-toast';
import { createRoomApi } from '../service/RoomService';
import { joinRoomApi } from '../service/RoomService';
import useChatContext from '../Context/ChatContext';
import { useNavigate } from 'react-router-dom';

function JoinCreateChat() {

const { roomId, setRoomId, currentUser, setCurrentUser, connected, setConnected } = useChatContext();
const navigation = useNavigate();  

const[detail,setDetail] = useState({
    roomId:"",
    userName:"",
})

function handleFormInputChange(event){
    setDetail({
        ...detail,
        [event.target.name]: event.target.value
    });
}

function vaidateForm(){
    if(detail.roomId === "" || detail.userName === ""){
        return false;
    }
    return true;
} 

async function joinRoom(){
    if(!vaidateForm()){
        toast.error("Please fill all the fields");
        return;
    }
    // logic to join room

    try{
        const data = await joinRoomApi(detail.roomId);
        toast.success("Jioned Room with ID :"+data.roomId);
        setRoomId(data.roomId);
        setCurrentUser(detail.userName);
        setConnected(true);
        navigation("/chatePage");

    }catch(error){
        console.log(error.response.status);
        if(error.response.status === 404){
            toast.error("Room with ID :"+detail.roomId+" not found. Please check Room ID");
            return;
        }
        toast.error("Error in joining room");
        return;
    }
}

async function createRoom(){
    if(!vaidateForm()){
        toast.error("Please fill all the fields");
        return;
    }
    // logic to create room
    try{
        const data = await createRoomApi(detail.roomId); 
        toast.success("Room is created with ID :"+data.roomId);
        setRoomId(data.roomId);
        setCurrentUser(detail.userName);
        setConnected(true);
        navigation("/chatePage");
    }catch(error){
        console.log(error.response.status);
        if(error.response.status === 400){
            toast.error("Room with same ID already exists. Please try with different Room ID"); 
            return;
        }
        toast.error("Error in creating room");
    }
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-2000">
      <div className="w-full max-w-md p-8 bg-gray-800 text-white rounded-2xl shadow-lg">
        <h4 className="text-xl font-bold text-center mb-4">Create Room/Join Room..</h4>

        <div className="mb-6">
          <label htmlFor="name" className="block text-gray-300 mb-2 font-semibold">
            Your Name
          </label>
          <input
            onChange={handleFormInputChange}
            value={detail.userName}
            type="text"
            name="userName"
            placeholder="Enter User Name"
            className="w-full px-4 py-2 rounded-2xl bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"

          />
        </div>

        <div className="mb-6">
          <label htmlFor="roomId" className="block text-gray-300 mb-2 font-semibold">
            RoomId/New RoomId
          </label>
          <input
            onChange={handleFormInputChange}
            value={detail.roomId}
            name="roomId"
            type="text"
            placeholder="Enter Room ID"
            className="w-full px-4 py-2 rounded-2xl bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className='flex justify-center gap-4'>
            <button 
            onClick={joinRoom}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-2xl transition duration-300 ">
              Join Room
            </button>

             <button 
             onClick={createRoom}
             className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-2xl transition duration-300">
              create Room
            </button>
        </div>
      </div>
    </div>
  )
}

export default JoinCreateChat
