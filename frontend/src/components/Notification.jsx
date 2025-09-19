import { useEffect } from 'react'

export default function Notification({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => onClose?.(), 2500)
    return () => clearTimeout(t)
  }, [notice, onClose])
  if (!notice) return null
  return (
    <div className={`alert position-fixed top-0 end-0 m-3 ${notice.type==='error'?'alert-danger':'alert-success'}`} role="alert" style={{ zIndex: 1080 }}>
      <div className="d-flex align-items-center gap-2">
        <div>{notice.message}</div>
        <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
      </div>
    </div>
  )
}


