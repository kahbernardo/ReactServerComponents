'use client'

import { useState } from 'react'

export default function ClientCounter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div className="counter">Contador: {count}</div>
      <button 
        className="interactive-button"
        onClick={() => setCount(count + 1)}
      >
        Incrementar
      </button>
      <button 
        className="interactive-button"
        onClick={() => setCount(count - 1)}
        style={{ marginLeft: '10px', background: '#e74c3c' }}
        onMouseOver={(e) => e.currentTarget.style.background = '#c0392b'}
        onMouseOut={(e) => e.currentTarget.style.background = '#e74c3c'}
      >
        Decrementar
      </button>
    </div>
  )
}
