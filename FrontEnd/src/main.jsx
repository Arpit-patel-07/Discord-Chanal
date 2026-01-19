import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Approutes from './Approutes.jsx'
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <>
    <Approutes></Approutes>
    <Toaster/>
  </>
)
