// components/UserForm.js
'use client'
import { useState, useEffect } from 'react'
import { useCreateUser, useUpdateUser } from '@/hooks/useUsers'

export default function UserForm({ user, onSuccess, onCancel }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: ''
    })

    const createUserMutation = useCreateUser()
    const updateUserMutation = useUpdateUser()

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                age: user.age ? user.age.toString() : ''
            })
        }
    }, [user])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            if (user) {
                await updateUserMutation.mutateAsync({
                    id: user.id,
                    userData: formData
                })
            } else {
                await createUserMutation.mutateAsync(formData)
            }

            setFormData({ name: '', email: '', age: '' })
            onSuccess?.()
        } catch (error) {
            console.error('Erreur:', error)
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const isLoading = createUserMutation.isPending || updateUserMutation.isPending

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Nom *
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email *
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700">
                    Âge
                </label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="0"
                    max="120"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {(createUserMutation.error || updateUserMutation.error) && (
                <div className="text-red-600 text-sm">
                    {createUserMutation.error?.message || updateUserMutation.error?.message}
                </div>
            )}

            <div className="flex gap-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                >
                    {isLoading ? 'Chargement...' : (user ? 'Modifier' : 'Ajouter')}
                </button>
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                        Annuler
                    </button>
                )}
            </div>
        </form>
    )
}