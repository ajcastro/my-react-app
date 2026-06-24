export interface User {
    id: number
    first_name: string
    last_name: string
    birthdate: string
    email: string
    phone_number: string
    photo: string
    rating: number
}

// Used for the add/edit form — id is empty string when creating a new user
export type UserFormData = Omit<User, 'id'> & { id: number | '' }
