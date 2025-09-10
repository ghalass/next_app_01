"use client"
import styles from "./page.module.css";

import { useState } from 'react';
import UserForm from '@/components/UserForm'
import UserList from '@/components/UserList'
import { useUsers } from "@/hooks/useUsers";
import { Spinner } from "react-bootstrap";

export default function Home() {
  const [showForm, setShowForm] = useState(false)
  const handleAddSuccess = () => {
    setShowForm(false)
  }

  const { data: users, isLoading, error } = useUsers()


  return (
    <div className={styles.page}>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Gestion des Utilisateurs
              </h1>
              <p className="text-gray-600">
                Application CRUD avec Next.js, Prisma et React Query
              </p>
            </div>

            {/* Actions */}
            <div className="mb-8">
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {showForm ? 'Masquer le formulaire' : 'Ajouter un utilisateur'}
              </button>
            </div>

            {/* Formulaire d'ajout */}
            {showForm && (
              <div className="bg-white p-6 rounded-lg shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  Nouvel utilisateur
                </h2>
                <UserForm onSuccess={handleAddSuccess} />
              </div>
            )}

            {/* Liste des utilisateurs */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">
                Liste des utilisateurs
              </h2>

              {isLoading && (
                <Spinner animation="border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
              )
              }

              <UserList />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
