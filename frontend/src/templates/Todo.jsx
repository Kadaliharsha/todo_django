import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Todos() {

    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const API_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000';

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/todos/`);
            setTasks(response.data)
        } catch(error) {
            console.error('Error fetching tasks', error);
        }
    }

    const addTask = async () => {
        try {
            // only add when input is not empty
            if (input.trim() !== '') {
                const response = await axios.post(`${API_URL}/api/todos/add/`,
                    {
                        title: input,
                        completed: false
                    }
                );
                // use functional update to avoid stale state
                setTasks(prev => [...prev, response.data]);
                setInput('');
            }
        }
        catch (error) {
            console.error('Error adding task:', error);
        }
    }
    const toggleCompleted = async (taskId) => {
        try {
            const taskToUpdate = tasks.find(t => t.id === taskId);
            if (taskToUpdate) {
                const response = await axios.put(`${API_URL}/api/todos/${taskId}/update/`,
                    {
                        title: taskToUpdate.title,
                        completed: !taskToUpdate.completed
                    }
                );
                const updatedTasks = tasks.map(t => 
                    t.id === taskId ? {
                        ...t, completed: response.data.completed
                    } : t
                );
                setTasks(updatedTasks);

            }
        }
        catch (error) {
            console.error('Error updating task:', error);
        }
    }

    const deleteTask = async (taskId) => {
        try {
            await axios.delete(`${API_URL}/api/todos/${taskId}/delete/`);
            setTasks(prev => prev.filter(t => t.id !== taskId));
        }
        catch(error) {
            console.error('Error deleting task', error);
        }
    }

    return (
        <div className="container">
            <div className="todo-app">
                <div className="app-title">
                    <h2>To-do app</h2>
                    <i className="fa-solid fa-book-bookmark"></i>
                </div>
                <div className="row">
                    <input type="text" id="input-box" placeholder="add your tasks" 
                    value={input} onChange={(e) => setInput(e.target.value)} />
                    <button onClick={addTask}>Add</button>
                </div>
                    <ul id="list-container">
                        {tasks.map(task => (
                            <li key={task.id}
                                onClick={() => toggleCompleted(task.id)}
                                className={task.completed ?'checked' : ''}>
                                {task.completed ? <del> { task.title } </del> : task.title }
                                <span className="close" onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}>&times;</span>
                            </li>
                        ))}
                    </ul>
            </div>
        </div>
    )
};