import { useState } from 'react'
import Home from './app/features/Home/Home'
import Customers from './app/features/Customers/Customers'

function App() {
  const [page, setPage] = useState('home')

  return (
    <main>
      <nav>
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('customers')}>Customers</button>
      </nav>

      {page === 'home' ? <Home /> : <Customers />}
    </main>
  )
}

export default App