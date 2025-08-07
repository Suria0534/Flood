// src/pages/Register.js
import React, { useState } from 'react';
import axios from 'axios';
import "../styles/Register.css";
import { useNavigate } from 'react-router-dom';


const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        role: 'victim'
    });
    const navigate = useNavigate();

    const [message, setMessage] = useState('');

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            setMessage(res.data.message);

            // ✅ Reset the form inputs
            setFormData({
                fullName: '',
                email: '',
                password: '',
                role: 'victim'
            });
            navigate('/victim-dashboard');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: 'auto' }}>
            <h2>Register</h2>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                <input name="fullName" placeholder="Full Name" onChange={handleChange} required /><br /><br />
                <input name="email" placeholder="Email" type="email" onChange={handleChange} required /><br /><br />
                <input name="password" placeholder="Password" type="password" onChange={handleChange} required /><br /><br />
                <select name="role" onChange={handleChange}>
                    <option value="victim">Flood Victim</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="ngo">NGO</option>
                    <option value="official">Government Official</option>
                </select><br /><br />
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
