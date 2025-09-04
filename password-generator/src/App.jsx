import { useState, useCallback, useEffect, useRef } from 'react';

function App() {

  const [length, setLength] = useState(8); 
  const [numberAllowed, setNumberAllowed] = useState(false); 
  const [charAllowed, setCharAllowed] = useState(false); 
  const [password, setPassword] = useState(''); 


  const passwordRef = useRef(null);


  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*()_+-=[]{}~`';

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

 
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select(); 
    window.navigator.clipboard.writeText(password); 
  }, [password]);

  
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

   return (
    
    <div className='container'>
      <h1 className='title'>Password Generator</h1>
      
      
      <div className='input-group'>
        <input
          type='text'
          value={password}
          className='password-display'
          placeholder='Password'
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className='copy-btn'
        >
          Copy
        </button>
      </div>

 
      <div className='controls-container'>
        <div className='control-item'>
          <input
            type='range'
            min={6}
            max={50}
            value={length}
            className='slider'
            onChange={(e) => {
              setLength(e.target.value);
            }}
          />
          <label>Length: {length}</label>
        </div>
        <div className='control-item'>
          <input
            type='checkbox'
            defaultChecked={numberAllowed}
            id='numberInput'
            onChange={() => {
              setNumberAllowed((prev) => !prev);
            }}
          />
          <label htmlFor='numberInput'>Numbers</label>
        </div>
        <div className='control-item'>
          <input
            type='checkbox'
            defaultChecked={charAllowed}
            id='characterInput'
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
          />
          <label htmlFor='characterInput'>Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
