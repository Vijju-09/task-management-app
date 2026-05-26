import React, { useState, useEffect } from 'react';

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState('');
    const token = localStorage.getItem('token');

    // Fetch tasks automatically when the component loads
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/tasks', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) {
                setTasks(data);
            }
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!taskInput.trim()) return;

        try {
            const response = await fetch('http://localhost:5000/api/tasks', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title: taskInput })
            });
            if (response.ok) {
                setTaskInput('');
                fetchTasks(); // Refresh list automatically
            }
        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login'; // Force redirect to login page
    };

    return (
        <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Task Dashboard</h1>
                <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}>
                    Logout
                </button>
            </div>
            
            <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Enter a new task..." 
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
                <button type="submit" style={{ padding: '10px 15px', background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>
                    Add Task
                </button>
            </form>

            <h2>Your Current Tasks</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tasks.length === 0 ? (
                    <p style={{ color: '#666' }}>No tasks found. Add one above!</p>
                ) : (
                    tasks.map(task => (
                        <li key={task._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f3f4f6', marginBottom: '8px', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
                            <span>{task.title}</span>
                            <button onClick={() => handleDelete(task._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>🗑️</button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default Dashboard;