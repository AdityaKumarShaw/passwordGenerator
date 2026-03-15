import { useCallback, useState,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setnumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState('')

  const copyPasswordToClipboard=() => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  }

  const passwordRef=useRef(null)

  const passwordGenerator=useCallback(()=>{
    let pass=''
    let str='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let nums='1234567890'
    let schar='!@#$%^&*()_+'
    if (numberAllowed) str+=nums
    if (charAllowed) str+=schar
    for (let i = 0; i < length; i++) {
      const rnm=Math.floor(Math.random()*str.length)
      pass+=str.charAt(rnm)
    }
    setpassword(pass)
  },[length,numberAllowed,charAllowed])

  useEffect(() => {
    passwordGenerator()
  },[length,numberAllowed,charAllowed])

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input 
          type="text" 
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly
          ref={passwordRef}
           />
          <button
          onClick={copyPasswordToClipboard} 
          className='order-none bg-blue-700 text-white px-3 py-0.5 cursor-pointer shrink-0'>copy</button>

      </div>
      <div
      className='flex text-sm gap-x-2'
      >
        <div
        className='flex items-center gap-x-1'
        >
          <input 
          type="range"
          min={6}
          max={50}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}}
          />
          <label htmlFor="length">length: {length}</label>
        </div> 
        <div
        className='flex items-center gap-x-1'
        >
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          onChange={() => {
            setnumberAllowed((prev) => !prev)
          }}
          className='cursor-pointer'
          />
          <label htmlFor="numberAllowed">Number</label>
        </div> 
        <div
        className='flex items-center gap-x-1'
        >
          <input 
          type="checkbox"
          defaultChecked={charAllowed}
          onChange={() => {
            setcharAllowed((prev) => !prev)
          }}
          className='cursor-pointer'
          />
          <label htmlFor="numberAllowed">Characters</label>
        </div> 
      </div>
    </div>
  )
}

export default App
