import { useState } from 'react'

export default function AdminLogin() {
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.message || 'Login failed')
      localStorage.setItem('trinord-admin-token', body.token)
      window.location.href = '/admin'
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="admin-login">
      <form className="login-card" onSubmit={submit}>
        <div className="logo" style={{ marginBottom: 28 }}>
          <img className="logo-image" src="/assets/trinord-logo.png" alt="" />
          <span>TRINORD</span>
        </div>
        <h1 style={{ color: 'var(--navy)', fontSize: 30 }}>Administrator Login</h1>
        <div className="field" style={{ marginBottom: 14 }}><label>Email</label><input name="email" type="email" required /></div>
        <div className="field" style={{ marginBottom: 18 }}><label>Password</label><input name="password" type="password" required /></div>
        <button className="btn btn-navy" type="submit" style={{ width: '100%' }}>Sign In</button>
        {error && <p style={{ color: '#b42318', marginTop: 14 }}>{error}</p>}
      </form>
    </div>
  )
}
