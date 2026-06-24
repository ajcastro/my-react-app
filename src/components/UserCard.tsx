import StarRating from './StarRating'
import type { User } from '../types'

interface UserCardProps {
    user: User
    onRatingChange: (userId: number, newRating: number) => void
    onEdit: (user: User) => void
    onDelete: (userId: number) => void
}

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })
}

function UserCard({ user, onRatingChange, onEdit, onDelete }: UserCardProps) {
    return (
        <div className="user-card">
            <div className="user-card-top">
                <img
                    className="user-photo"
                    src={user.photo || `https://i.pravatar.cc/150?u=${user.id}`}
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
                    <button className="btn btn-edit" onClick={() => onEdit(user)}>Edit</button>
                    <button className="btn btn-delete" onClick={() => onDelete(user.id)}>Delete</button>
                </div>
            </div>
        </div>
    )
}

export default UserCard
