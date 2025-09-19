import { useEffect, useMemo, useState } from 'react'
import { API_BASE_URL } from '../config'

export default function HomeView({ notify }) {
  const token = useMemo(() => localStorage.getItem('token'), [])
  const [users, setUsers] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [edit, setEdit] = useState({ name: '', phone: '', profession: '' })

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/users`, { headers: { Authorization: `Bearer ${token}` } })
    const data = await res.json()
    if (res.ok) setUsers(data.users)
  }
  useEffect(() => { load() }, [])

  const updateUser = async (id, updates) => {
    const res = await fetch(`${API_BASE_URL}/users/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(updates) })
    const data = await res.json()
    if (res.ok) { setUsers((prev) => prev.map((u) => (u.id === id ? data.user : u))); notify?.({ type: 'success', message: 'User updated' }) }
    else notify?.({ type: 'error', message: data.message || 'Update failed' })
  }

  const deleteUser = async (id) => {
    const res = await fetch(`${API_BASE_URL}/users/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    const data = await res.json()
    if (res.ok) { setUsers((prev) => prev.filter((u) => u.id !== id)); notify?.({ type: 'success', message: 'User deleted' }) }
    else notify?.({ type: 'error', message: data.message || 'Delete failed' })
  }

  const selectUser = (u) => { setSelectedId(u.id); setEdit({ name: u.name, phone: u.phone, profession: u.profession }) }
  const saveSelected = async (e) => { e.preventDefault(); if (!selectedId) return; await updateUser(selectedId, edit) }

  return (
    <div>
      <h3 className="mb-3">Registered Users</h3>
      <div className="table-responsive-sm">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th className="text-nowrap">Select</th>
              <th className="text-nowrap">Name</th>
              <th className="text-nowrap">Email</th>
              <th className="text-nowrap">Phone</th>
              <th className="text-nowrap">Profession</th>
              <th className="text-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className={selectedId===u.id?'table-primary':''}>
                <td><input type="radio" name="selectedUser" checked={selectedId===u.id} onChange={()=>selectUser(u)} /></td>
                <td className="text-break">{u.name}</td>
                <td className="text-break">{u.email}</td>
                <td>{u.phone}</td>
                <td className="text-break">{u.profession}</td>
                <td className="text-end"><button className="btn btn-sm btn-danger" onClick={()=>deleteUser(u.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card p-3 mt-3">
        <h5 className="mb-3">Edit Selected User</h5>
        <form className="row gy-2 gx-2" onSubmit={saveSelected}>
          <div className="col-12 col-md-4"><input className="form-control" placeholder="Name" value={edit.name} onChange={(e)=>setEdit({...edit,name:e.target.value})} disabled={!selectedId} required /></div>
          <div className="col-12 col-md-4"><input className="form-control" placeholder="Phone" value={edit.phone} onChange={(e)=>setEdit({...edit,phone:e.target.value})} disabled={!selectedId} required /></div>
          <div className="col-12 col-md-4"><input className="form-control" placeholder="Profession" value={edit.profession} onChange={(e)=>setEdit({...edit,profession:e.target.value})} disabled={!selectedId} required /></div>
          <div className="col-12 text-end"><button className="btn btn-primary" type="submit" disabled={!selectedId}>Save Changes</button></div>
        </form>
      </div>
    </div>
  )
}


