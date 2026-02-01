import React, { useState, useEffect } from 'react'
import { TaskContext } from './TaskContext'

const TaskStates = (props) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [tasks, setTasks] = useState([])
    const [editingTask, setEditingTask] = useState(null);

    const fetchLogin = async (formData) => {

        try {
            const response = await fetch(
                "https://task-manager-backend-kmf0.onrender.com/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                    credentials: "include",
                }
            );

            const data = await response.json();
            console.log("Response Data:", data);

            if (response.ok) {
                getUser()
                console.log("Navigating to Home...");
            }
        } catch (err) {
            console.error("Error:", err);
        }
    };

    const fetchSignup = async (formData) => {
        try {
            const res = await fetch("https://task-manager-backend-kmf0.onrender.com/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (res.ok) {
                await getUser();
            } else {
                alert(data.message || "Signup failed");
            }

        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

    const fetchLogout = async () => {
        try {
            const response = await fetch("https://task-manager-backend-kmf0.onrender.com/api/auth/logout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
            });

            const data = await response.json();

            if (response.ok) {
                setIsAuthenticated(false);
                await getUser();
            } else {
                alert(data.message || "Logout failed");
            }

        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

    const createTask = async (formData) => {
        try {
            const response = await fetch('https://task-manager-backend-kmf0.onrender.com/api/crud_tasks/createTask',
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                    credentials: "include",
                }
            );

            const data = await response.json();
            console.log("Response Data:", data);

            if (response.ok) {
                await getUser();
            }
        } catch (err) {
            console.error("Error:", err);
        }
    };

    const deleteTask = async (id) => {
        await fetch(`https://task-manager-backend-kmf0.onrender.com/api/crud_tasks/deleteTask/${id}`, {
            method: "DELETE",
            credentials: "include"
        });

        await getUser();
    };

    const updateTask = async (id, updatedData) => {
        const response = await fetch(
            `https://task-manager-backend-kmf0.onrender.com/api/crud_tasks/updateTask/${id}`,
            {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(updatedData),
            }
        );

        const data = await response.json();

        if (response.ok) {
            await getUser()
        }
    };


    const getUser = async () => {
        try {
            const response = await fetch(
                "https://task-manager-backend-kmf0.onrender.com/api/auth/getUser",
                { credentials: "include" }
            );

            const data = await response.json();
            if (response.ok) {
                setIsAuthenticated(true);
                setTasks(data.tasks);
            } else {
                setIsAuthenticated(false);
                setTasks([]);
            }
        } catch (err) {
            setIsAuthenticated(false);
            setTasks([]);
        }
    };



    useEffect(() => {
        getUser()
    }, [])


    return (
        <>
            <TaskContext.Provider value={{ isAuthenticated, setIsAuthenticated, fetchSignup, fetchLogin, tasks, createTask, deleteTask, editingTask, setEditingTask, updateTask, fetchLogout }}>
                {props.children}
            </TaskContext.Provider>
        </>
    )
}

export default TaskStates
