// hooks/useUsers.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

// Fonctions API
const fetchUsers = async () => {
    const response = await fetch(`${API_URL}/api/users`)
    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des utilisateurs')
    }
    return response.json()
}

const fetchUser = async (id) => {
    const response = await fetch(`${API_URL}/api/users/${id}`)
    if (!response.ok) {
        throw new Error('Erreur lors de la récupération de l\'utilisateur')
    }
    return response.json()
}

const createUser = async (userData) => {
    const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erreur lors de la création')
    }
    return response.json()
}

const updateUser = async ({ id, userData }) => {
    const response = await fetch(`${API_URL}/api/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erreur lors de la mise à jour')
    }
    return response.json()
}

const deleteUser = async (id) => {
    const response = await fetch(`${API_URL}/api/users/${id}`, {
        method: 'DELETE',
    })
    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erreur lors de la suppression')
    }
    return response.json()
}

// Hooks personnalisés
export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    })
}

export const useUser = (id) => {
    return useQuery({
        queryKey: ['user', id],
        queryFn: () => fetchUser(id),
        enabled: !!id,
    })
}

export const useCreateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}

export const useUpdateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateUser,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            queryClient.invalidateQueries({ queryKey: ['user', data.id] })
        },
    })
}

export const useDeleteUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}