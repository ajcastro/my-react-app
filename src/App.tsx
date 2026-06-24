import { useState, useEffect } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import UserCard from './components/UserCard'
import type { User, UserFormData } from './types'

const INITIAL_USERS = [
  {
    id: 1,
    first_name: 'Juan',
    last_name: 'Dela Cruz',
    birthdate: '1995-01-15',
    email: 'juan@email.com',
    phone_number: '+63 912 345 6789',
    photo: 'https://i.pravatar.cc/150?img=11',
    rating: 4,
  },
  {
    id: 2,
    first_name: 'Maria',
    last_name: 'Santos',
    birthdate: '1998-06-22',
    email: 'maria@email.com',
    phone_number: '+63 998 888 7777',
    photo: 'https://i.pravatar.cc/150?img=47',
    rating: 5,
  },
  {
    id: 3,
    first_name: 'Carlos',
    last_name: 'Reyes',
    birthdate: '1990-03-08',
    email: 'carlos@email.com',
    phone_number: '+63 917 111 2222',
    photo: 'https://i.pravatar.cc/150?img=52',
    rating: 3,
  },
]

// Simulates an API fetch — replace the body with a real fetch() call later
function fetchUsers(): Promise<User[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(INITIAL_USERS), 2000)
  })
}

const EMPTY_USER: UserFormData = {
  id: '',
  first_name: '',
  last_name: '',
  birthdate: '',
  email: '',
  phone_number: '',
  photo: '',
  rating: 0,
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [formUser, setFormUser] = useState<UserFormData | null>(null)

  useEffect(() => {
    fetchUsers().then((data) => {
      setUsers(data)
      setLoading(false)
    })
  }, [])

  function handleRatingChange(userId: number, newRating: number) {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, rating: newRating } : u))
    )
  }

  function handleEdit(user: User) {
    setFormUser(user)
  }

  function handleDelete(userId: number) {
    setUsers((prev) => prev.filter((u) => u.id !== userId))
  }

  function handleSave(userData: UserFormData) {
    if (userData.id) {
      // Edit: replace existing user
      const updated: User = { ...userData, id: userData.id }
      setUsers((prev) =>
        prev.map((u) => (u.id === updated.id ? updated : u))
      )
    } else {
      // Add: generate new id and append
      const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1
      setUsers((prev) => [...prev, { ...userData, id: newId }])
    }
    setFormUser(null)
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Users</h1>
        <button className="btn-add" onClick={() => setFormUser(EMPTY_USER)}>
          + Add User
        </button>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner" />
          Loading users...
        </div>
      ) : (
        <div className="user-list">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onRatingChange={handleRatingChange}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {formUser !== null && (
        <UserForm
          user={formUser}
          onSave={handleSave}
          onCancel={() => setFormUser(null)}
        />
      )}
    </div>
  )
}

export default App
