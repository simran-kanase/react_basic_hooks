import {useState,useCallback, useEffect,useRef} from 'react';

function App() {

  const [length,setLength] = useState(8);
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [characterAllowed,setCharacterAllowed] = useState(false);
  const [password,setPassword] = useState("");


  //useRef hook 
  const passwordRef = useRef(null);
  
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if(numberAllowed) str += "0123456789";
    if(characterAllowed) str += "!@#$%^&*(){}[]"

    for(let i = 1;i<=length;i++){
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);

  },[length,numberAllowed,characterAllowed,setPassword]);
  

  const copyPasswordtoClipBoard = useCallback(()=>{
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0,999); thisi s for the selction range means how much you want to select 
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordGenerator();
  },[length,numberAllowed, characterAllowed]);
  
  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 text-orange-500 bg-gray-700'>
        <h1 className='text-center m-1 mb-4'>Password generator</h1>
        <div className='flex shadow-md rounded-lg overflow-hidden mb-4'>
          <input type="text" 
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='Password'
          readOnly
          ref={passwordRef}
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
          onClick={copyPasswordtoClipBoard}
          >Copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type='range'
            min = {6}
            max = {20}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
             />
             <label >Length: {length}</label>
          </div>
          <div className ="flex items-center gap-x-1" >
             <input 
             type="checkbox" 
             defaultChecked = {numberAllowed}
             id = "numberInput"
             onChange={()=>{
              setNumberAllowed((prev) => !prev)
             }}
             />
             <label htmlFor="numberInput">Numbers</label>
          </div>

             <div className ="flex items-center gap-x-1" >
             <input 
             type="checkbox" 
             defaultChecked = {numberAllowed}
             id = "charInput"
             onChange={()=>{
              setCharacterAllowed((prev) => !prev)
             }}
             />
             <label htmlFor="charInput">Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
