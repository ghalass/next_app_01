// components/UserList.js
'use client'
import { useState } from 'react'
import { useUsers, useDeleteUser } from '@/hooks/useUsers'
import UserForm from './UserForm'

export default function UserList() {
    const [editingUser, setEditingUser] = useState(null)
    const { data: users, isLoading, error } = useUsers()
    const deleteUserMutation = useDeleteUser()

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
            try {
                await deleteUserMutation.mutateAsync(id)
            } catch (error) {
                console.error('Erreur lors de la suppression:', error)
            }
        }
    }

    const handleEdit = (user) => {
        setEditingUser(user)
    }

    const handleEditSuccess = () => {
        setEditingUser(null)
    }

    const handleEditCancel = () => {
        setEditingUser(null)
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-red-600">Erreur: {error.message}</p>
            </div>
        )
    }

    if (!users || users.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                Aucun utilisateur trouvé
            </div>
        )
    }

    return (
        <div className="space-y-4">


            {editingUser && (
                <div className="bg-gray-50 p-4 rounded-lg border">
                    <h3 className="text-lg font-semibold mb-4">Modifier l'utilisateur</h3>
                    <UserForm
                        user={editingUser}
                        onSuccess={handleEditSuccess}
                        onCancel={handleEditCancel}
                    />
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {users.map((user) => (
                    <div key={user.id} className="bg-white p-4 rounded-lg shadow border">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">{user.name}</h3>
                            <p className="text-gray-600">{user.email}</p>
                            {user.age && (
                                <p className="text-gray-500">Âge: {user.age} ans</p>
                            )}
                            <p className="text-xs text-gray-400">
                                Créé le: {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                            </p>
                        </div>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => handleEdit(user)}
                                disabled={editingUser?.id === user.id}
                                className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 disabled:opacity-50"
                            >
                                {editingUser?.id === user.id ? 'En cours...' : 'Modifier'}
                            </button>
                            <button
                                onClick={() => handleDelete(user.id)}
                                disabled={deleteUserMutation.isPending}
                                className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
                            >
                                {deleteUserMutation.isPending ? 'Suppression...' : 'Supprimer'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {deleteUserMutation.error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <p className="text-red-600">
                        Erreur lors de la suppression: {deleteUserMutation.error.message}
                    </p>
                </div>
            )}
        </div>
    )
}