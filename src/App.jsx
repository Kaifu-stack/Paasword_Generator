import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberall, setnumAll] = useState(false)
  const [charall, setChar] = useState(false)
  const [password, setPassword] = useState("")
  const [color, setColor] = useState("bg-blue-500");

  // useRef hook

  const passwordRef = useRef(null);
  const copypasswordToclipboard = useCallback(() => {
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0, 2);
    window.navigator.clipboard.writeText(password)
    setColor("bg-red-500")
  }, [password])

  // Generates password
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberall) str += "0123456789"
    if (charall) str += "!@#$%^&*()~`+=_"
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)

    }
    setPassword(pass)
  }, [length, numberall, charall, setPassword])
  useEffect(() => { passwordGenerator() }, [length, numberall, charall, passwordGenerator])
  return (
    <>
      <h1 className="text-4xl text-white border-4 bg-gradient-to-b from-cyan-500 to-cyan-900 px-2 py-2 bg-cyan-500 shadow-lg shadow-cyan-400 rounded-3xl ">
        Password Generator
      </h1>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-gray-600 bg-gray-700 ">
        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white px-2 py-2 my-6 mx-1">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 animate-bounce text-lg"
            placeholder='Password'
            readOnly
            ref={passwordRef}
          ></input>
          <button
            onClick={copypasswordToclipboard}

            className={`${color} text-white px-3 py-0.5 shrink-0 rounded-2xl transition-colors duration-3000 `}
          >
            Copy
          </button>
        </div>
        <div className='flex test-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range"
              min={6}
              max={20}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }}
            >
            </input>
            <label className='text-orange-400'>
              Length: {length}
            </label>

          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numberall}
              id="numberInput"
              onChange={() => { setnumAll((prev) => !prev); }}
            >
            </input>
            <label htmlFor='numberInput' className="text-orange-400">Numbers</label>

          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charall}
              id="charInput"
              onChange={() => { setChar((prev) => !prev); }}
            >
            </input>
            <label htmlFor='numberInput' className="text-orange-400">Chracters</label>

          </div>

        </div>

      </div >
    </>
  )
}

export default App
