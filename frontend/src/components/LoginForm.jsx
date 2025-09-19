import { useMemo, useState } from 'react'
import { API_BASE_URL } from '../config'
import { isValidEmail } from './validators'

export default function LoginForm({ onLogin, notify }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const computeErrors = (f) => {
    const e = {}
    if (!isValidEmail(f.email)) e.email = 'Enter a valid email address'
    if (!f.password) e.password = 'Password is required'
    return e
  }
  const liveErrors = useMemo(() => computeErrors(form), [form])

  const onChange = (k, v) => { const n = { ...form, [k]: v }; setForm(n) }
  const onBlur = (k) => setTouched((t) => ({ ...t, [k]: true }))

  const submit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    const eNow = computeErrors(form)
    setErrors(eNow)
    if (Object.keys(eNow).length > 0) return
    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json().catch(() => ({}))
      if (res.ok) { localStorage.setItem('token', data.token); notify?.({ type: 'success', message: 'Logged in' }); onLogin?.(data.user) }
      else notify?.({ type: 'error', message: data.message || 'Login failed' })
    } finally { setSubmitting(false) }
  }

  return (
    <div className="card p-4">
      <h3 className="mb-3">Login</h3>
      <form onSubmit={submit} noValidate>
        <div className="row gy-2 gx-2">
          <div className="col-12">
            <input className={`form-control ${((submitted||touched.email) && (errors.email||liveErrors.email))?'is-invalid':''}`} placeholder="Email" value={form.email} onChange={(e)=>onChange('email', e.target.value)} onBlur={()=>onBlur('email')} />
            {((submitted||touched.email) && (errors.email||liveErrors.email)) && <div className="invalid-feedback">{errors.email||liveErrors.email}</div>}
          </div>
          <div className="col-12">
            <div className="input-group">
              <input
                className={`form-control ${((submitted||touched.password) && (errors.password||liveErrors.password))?'is-invalid':''}`}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={form.password}
                onChange={(e)=>onChange('password', e.target.value)}
                onBlur={()=>onBlur('password')}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={()=>setShowPassword((v)=>!v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {((submitted||touched.password) && (errors.password||liveErrors.password)) && <div className="invalid-feedback">{errors.password||liveErrors.password}</div>}
          </div>
          <div className="col-12 text-end">
            <button className="btn btn-success" type="submit" disabled={submitting || Object.keys(liveErrors).length>0}>Login</button>
          </div>
        </div>
      </form>
    </div>
  )
}


