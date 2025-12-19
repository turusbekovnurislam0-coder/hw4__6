import React, { useState, useEffect } from 'react'

function App() {
  const [text, setText] = useState("")
  const [list, setList] = useState(JSON.parse(localStorage.getItem("list")) || [])

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list))
  }, [list])


  return (
    <div className='vvv'>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => setList([...list, text])}>Создать</button>

      {list.map((item, i) => <h1 key={i}>{item}</h1>)}
    </div>
  )
}

export default App
