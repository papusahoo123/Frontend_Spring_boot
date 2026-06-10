 

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function  EditUser() {
    const navigate = useNavigate();

    const {id} = useParams();

    const [user, setUser] = useState({
        name: "",
        username: "",
        email: ""
    });

    const { name, username, email } = user;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };


    useEffect(() => {
        loadUser();
        //console.log("useEffect called");
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(user);
        await axios.put(`http://localhost:8080/user/${id}`, user);
         
        navigate("/");
    };

    const loadUser = async () => {
        const result = await axios.get(`http://localhost:8080/user/${id}`);
        setUser(result.data);
    };

    return (
        <div>
            <h2 className="text-center">Edit User</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter your name"
                        value={name}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                        type="text"
                        name="username"
                        className="form-control"
                        placeholder="Enter your username"
                        value={username}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="text"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={email}
                        onChange={handleChange}
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-outline-primary"
                >
                    Submit
                </button>

                <button
                    type="button"
                    className="btn btn-outline-danger mx-2"
                    onClick={() => navigate("/")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}