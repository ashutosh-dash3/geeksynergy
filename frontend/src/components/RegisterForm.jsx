import { useMemo, useState } from 'react'
import { API_BASE_URL } from '../config'
import { isValidEmail, isValidPhone, isValidName } from './validators'

export default function RegisterForm({ onRegistered, notify }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', profession: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const computeErrors = (f) => {
    const e = {}
    if (!isValidName(f.name)) e.name = 'Name should only have letters and spaces (min 2)'
    if (!isValidEmail(f.email)) e.email = 'Enter a valid email address'
    if (!f.password || f.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (!isValidPhone(f.phone)) e.phone = 'Phone must be 10 digits'
    if (!f.profession) e.profession = 'Profession is required'
    return e
  }
  const liveErrors = useMemo(() => computeErrors(form), [form])

  const onChange = (key, value) => {
    const next = { ...form, [key]: value }
    setForm(next)
  }
  const onBlur = (key) => setTouched((t) => ({ ...t, [key]: true }))

  const submit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    const eNow = computeErrors(form)
    setErrors(eNow)
    if (Object.keys(eNow).length > 0) return
    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) { notify?.({ type: 'success', message: 'User registered successfully' }); onRegistered?.() }
      else notify?.({ type: 'error', message: data.message || 'Registration failed' })
    } finally { setSubmitting(false) }
  }

  return (
    <div className="card p-4">
      <h3 className="mb-3">Register</h3>
      <form onSubmit={submit} noValidate>
        <div className="row gy-2 gx-2">
          <div className="col-12 col-md-6">
            <input className={`form-control ${((submitted||touched.name) && (errors.name||liveErrors.name))?'is-invalid':''}`} placeholder="Name" value={form.name} onChange={(e)=>onChange('name', e.target.value)} onBlur={()=>onBlur('name')} required />
            {((submitted||touched.name) && (errors.name||liveErrors.name)) && <div className="invalid-feedback">{errors.name||liveErrors.name}</div>}
          </div>
          <div className="col-12 col-md-6">
            <input className={`form-control ${((submitted||touched.email) && (errors.email||liveErrors.email))?'is-invalid':''}`} type="email" placeholder="Email" value={form.email} onChange={(e)=>onChange('email', e.target.value)} onBlur={()=>onBlur('email')} required />
            {((submitted||touched.email) && (errors.email||liveErrors.email)) && <div className="invalid-feedback">{errors.email||liveErrors.email}</div>}
          </div>
          <div className="col-12 col-md-6">
            <div className="input-group">
              <input
                className={`form-control ${((submitted||touched.password) && (errors.password||liveErrors.password))?'is-invalid':''}`}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={form.password}
                onChange={(e)=>onChange('password', e.target.value)}
                onBlur={()=>onBlur('password')}
                required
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
          <div className="col-12 col-md-6">
            <input className={`form-control ${((submitted||touched.phone) && (errors.phone||liveErrors.phone))?'is-invalid':''}`} placeholder="Phone (10 digits)" value={form.phone} onChange={(e)=>onChange('phone', e.target.value)} onBlur={()=>onBlur('phone')} required />
            {((submitted||touched.phone) && (errors.phone||liveErrors.phone)) && <div className="invalid-feedback">{errors.phone||liveErrors.phone}</div>}
          </div>
          <div className="col-12">
            <input className={`form-control ${((submitted||touched.profession) && (errors.profession||liveErrors.profession))?'is-invalid':''}`} placeholder="Profession" value={form.profession} onChange={(e)=>onChange('profession', e.target.value)} onBlur={()=>onBlur('profession')} required />
            {((submitted||touched.profession) && (errors.profession||liveErrors.profession)) && <div className="invalid-feedback">{errors.profession||liveErrors.profession}</div>}
          </div>
        </div>
        <button className="btn btn-primary mt-3" type="submit" disabled={submitting || Object.keys(liveErrors).length>0}>Register</button>
      </form>
    </div>
  )
}


