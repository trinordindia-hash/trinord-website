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
    <div className="grid min-h-screen place-items-center bg-[linear-gradient(135deg,#064675,#09283e)]">
      <form className="w-[min(420px,calc(100%-40px))] bg-white p-9" onSubmit={submit}>
        <div className="mb-7 flex items-center gap-2 text-[27px] font-black tracking-[-0.04em] text-[#064675]">
          <img className="size-[42px] shrink-0 rounded-full object-cover" src="/assets/trinord-logo.png" alt="" />
          <span className="text-[#f58220]">TRINORD</span>
        </div>
        <h1 className="text-[30px] font-bold text-[#064675]">Administrator Login</h1>
        <div className="mb-[14px] grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">Email</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="email" type="email" required /></div>
        <div className="mb-[18px] grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">Password</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="password" type="password" required /></div>
        <button className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#064675] px-5 font-extrabold text-white transition hover:bg-[#09283e]" type="submit">Sign In</button>
        {error && <p className="mt-[14px] text-[#b42318]">{error}</p>}
      </form>
    </div>
  )
}
