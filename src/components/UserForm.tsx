import { useState } from 'react'
import StarRating from './StarRating'
import type { UserFormData } from '../types'

interface UserFormProps {
    user?: UserFormData
    onSave: (userData: UserFormData) => void
    onCancel: () => void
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

function UserForm({ user = EMPTY_USER, onSave, onCancel }: UserFormProps) {
    const [form, setForm] = useState<UserFormData>({ ...EMPTY_USER, ...user })
    const [errors, setErrors] = useState<Record<string, string>>({})

    const isEditing = Boolean(form.id)

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value } as UserFormData))
        setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    function validate(): Record<string, string> {
        const next: Record<string, string> = {}
        if (!form.first_name.trim()) next.first_name = 'First name is required'
        if (!form.last_name.trim()) next.last_name = 'Last name is required'
        if (!form.birthdate) next.birthdate = 'Birthdate is required'
        if (!form.email.trim()) {
            next.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            next.email = 'Enter a valid email'
        }
        if (!form.phone_number.trim()) next.phone_number = 'Phone number is required'
        return next
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const validationErrors = validate()
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }
        onSave(form)
    }

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{isEditing ? 'Edit User' : 'Add User'}</h2>
                    <button className="modal-close" onClick={onCancel} aria-label="Close">
                        ✕
                    </button>
                </div>

                <form className="user-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="first_name">First Name</label>
                            <input
                                id="first_name"
                                name="first_name"
                                value={form.first_name}
                                onChange={handleChange}
                                placeholder="Juan"
                            />
                            {errors.first_name && (
                                <span className="form-error">{errors.first_name}</span>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="last_name">Last Name</label>
                            <input
                                id="last_name"
                                name="last_name"
                                value={form.last_name}
                                onChange={handleChange}
                                placeholder="Dela Cruz"
                            />
                            {errors.last_name && (
                                <span className="form-error">{errors.last_name}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="birthdate">Birthdate</label>
                        <input
                            id="birthdate"
                            name="birthdate"
                            type="date"
                            value={form.birthdate}
                            onChange={handleChange}
                        />
                        {errors.birthdate && (
                            <span className="form-error">{errors.birthdate}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="juan@email.com"
                        />
                        {errors.email && (
                            <span className="form-error">{errors.email}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone_number">Phone Number</label>
                        <input
                            id="phone_number"
                            name="phone_number"
                            value={form.phone_number}
                            onChange={handleChange}
                            placeholder="+63 912 345 6789"
                        />
                        {errors.phone_number && (
                            <span className="form-error">{errors.phone_number}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="photo">Photo URL</label>
                        <input
                            id="photo"
                            name="photo"
                            value={form.photo}
                            onChange={handleChange}
                            placeholder="https://example.com/photo.jpg"
                        />
                    </div>

                    <div className="form-group">
                        <label>Rating</label>
                        <StarRating
                            rating={form.rating}
                            onChange={(value) =>
                                setForm((prev) => ({ ...prev, rating: value }))
                            }
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-cancel" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-save">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UserForm
