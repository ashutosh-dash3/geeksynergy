import { useEffect, useState } from 'react'
import './App.css'
import Notification from './components/Notification.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import LoginForm from './components/LoginForm.jsx'
import HomeView from './components/HomeView.jsx'

function App() {
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('login')
  const [notice, setNotice] = useState(null)
  const notify = (n) => {
    setNotice(n)
    setTimeout(() => setNotice(null), 2500)
  }
  useEffect(() => {
    if (localStorage.getItem('token')) setTab('home')
  }, [])
  return (
    <div className="container py-4">
      <Notification notice={notice} onClose={()=>setNotice(null)} />
      <h2 className="mb-4">GeekSynergy</h2>
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item"><button className={`nav-link ${tab==='login'?'active':''}`} onClick={()=>setTab('login')}>Login</button></li>
        <li className="nav-item"><button className={`nav-link ${tab==='register'?'active':''}`} onClick={()=>setTab('register')}>Register</button></li>
        <li className="nav-item"><button className={`nav-link ${tab==='home'?'active':''}`} onClick={()=>setTab('home')}>Home</button></li>
      </ul>
      {tab==='register' && <RegisterForm onRegistered={()=>setTab('login')} notify={notify} />}
      {tab==='login' && <LoginForm onLogin={()=>setTab('home')} notify={notify} />}
      {tab==='home' && <HomeView notify={notify} />}
    </div>
  )
}

export default App
