import { useState } from 'react'
import { apiRequest, tokenKey } from '../../services/api'

export default function AdminLogin() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    try {
      const body = await apiRequest('/api/auth/login', { method: 'POST', body: data })
      localStorage.setItem(tokenKey, body.token)
      window.location.replace('/admin' + window.location.hash)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-dvh grid-cols-1 place-items-center bg-[linear-gradient(135deg,#064675,#09283e)] px-4 py-6">
      <form className="w-full max-w-[420px] bg-white p-5 sm:p-9 [&>div]:grid-cols-1" onSubmit={submit}>
        <div className="mb-7 flex items-center gap-2 text-[27px] font-black tracking-[-0.04em] text-[#064675]">
          <img className="size-[42px] shrink-0 rounded-full object-cover" src="/assets/trinord-logo.png" alt="" />
          <span className="text-[#f58220]">TRINORD</span>
        </div>
        <h1 className="mb-5 text-[clamp(1.5rem,6.4vw,1.875rem)] leading-tight font-bold text-[#064675]">Administrator Login</h1>
        <div className="mb-[14px] grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">Email</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="email" type="email" required /></div>
        <div className="mb-[18px] grid gap-[7px]"><label className="text-[13px] font-extrabold text-[#064675]">Password</label><input className="w-full rounded-[3px] border border-[#dce4ea] bg-white px-[14px] py-[13px] outline-none focus:border-[#064675]" name="password" type="password" required /></div>
        <button disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#064675] px-5 font-extrabold text-white transition hover:bg-[#09283e]" type="submit">{busy ? 'Signing in…' : 'Sign In'}</button>
        {error && <p className="mt-[14px] text-[#b42318]">{error}</p>}
      </form>
    </div>
  )
}
