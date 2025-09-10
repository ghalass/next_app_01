'use client'

import { useLogin } from "@/hooks/useAuth";
import { useState } from "react";
import { Button, Card, FloatingLabel, Form, Spinner } from "react-bootstrap";

const LoginPage = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const loginMutation = useLogin()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await loginMutation.mutateAsync(formData)
            // setFormData({ name: '', email: '', age: '' })
            // onSuccess?.()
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

    const isLoading = loginMutation.isPending

    return (
        <>
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Card style={{ width: '30rem' }}>
                    <Card.Body>
                        <Card.Title>Se connecter</Card.Title>

                        <Form onSubmit={handleSubmit} autoComplete="off" >
                            <FloatingLabel
                                controlId="floatingInput"
                                label="Email"
                                className="mb-3"
                            >

                                <Form.Control name="email" type="email" placeholder="name@example.com" value={formData.email}
                                    onChange={handleChange} />
                            </FloatingLabel>
                            <FloatingLabel controlId="floatingPassword" label="Mot de passe">
                                <Form.Control name="password" type="password" placeholder="Mot de passe" value={formData.password}
                                    onChange={handleChange} />
                            </FloatingLabel>

                            <Button disabled={isLoading} type="submit" variant="outline-primary" className="mt-2 float-end">
                                {<>
                                    <Spinner
                                        as="span"
                                        animation="border"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                        hidden={!isLoading}
                                    /> Se connecter
                                </>}
                            </Button>
                        </Form>
                        {loginMutation.isError && (
                            <p className="text-danger fst-italic">{loginMutation.error?.message}</p>
                        )}
                    </Card.Body>
                </Card>

            </div>


        </>
    )
}

export default LoginPage