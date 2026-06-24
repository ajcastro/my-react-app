import { useState, useEffect } from 'react'
import './App.css'
import StarRating from './components/StarRating'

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
function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(INITIAL_USERS), 2000)
  })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function UserCard({ user, onRatingChange }) {
  return (
    <div className="user-card">
      <div className="user-card-top">
        <img
          className="user-photo"
          src={user.photo}
          alt={`${user.first_name} ${user.last_name}`}
        />
        <div className="user-info">
          <div className="user-name">
            {user.first_name} {user.last_name}
          </div>
          <div className="user-detail">
            <span>📅</span> {formatDate(user.birthdate)}
          </div>
          <div className="user-detail">
            <span>✉️</span> {user.email}
          </div>
          <div className="user-detail">
            <span>📞</span> {user.phone_number}
          </div>
        </div>
      </div>

      <hr className="user-card-divider" />

      <div className="user-card-footer">
        <StarRating
          rating={user.rating}
          onChange={(value) => onRatingChange(user.id, value)}
        />
        <div className="user-actions">
          <button className="btn btn-view">View Profile</button>
          <button className="btn btn-edit">Edit</button>
          <button className="btn btn-delete">Delete</button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers().then((data) => {
      setUsers(data)
      setLoading(false)
    })
  }, [])

  function handleRatingChange(userId, newRating) {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, rating: newRating } : u))
    )
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Users</h1>
        <button className="btn-add">+ Add User</button>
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
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default App
