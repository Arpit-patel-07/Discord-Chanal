import React from 'react'
import toast from 'react-hot-toast'

const App = () => {
  return (
    <div>
      <h1>Hello my Name is Arpit !</h1>
      <button 
      className='bg-red-700 border-green-500 text-white px-4 py-2 rounded' 
      onClick={()=>{
        toast.success('This is a success message!');
      }}>
        Show Toast
      </button>
    </div>
  )
}

export default App
