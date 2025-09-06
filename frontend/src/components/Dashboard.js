import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function Dashboard() {
    const [message, setMessage] = useState('Loading...');
    const navigate = useNavigate();

    axios.defaults.withCredentials = true;

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/dashboard');
                setMessage(response.data.message);
            } catch (error) {
                setMessage(error.response?.data?.message || 'Unauthorized');
                navigate('/login');
            }
        };
        checkAuth();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await axios.post('http://localhost:5000/api/logout');
            navigate('/login');
        } catch (error) {
            setMessage('Logout failed.');
        }
    };

    return (
        <div>
            <h2>Dashboard</h2>
            <p>{message}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Dashboard;
