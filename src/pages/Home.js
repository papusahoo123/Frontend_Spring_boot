//rfc

import { useEffect } from 'react';
import React, { useState } from 'react'
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function Home({ search }) {
    const [users, setUsers] = useState([]);
     
    const { id } = useParams();

    useEffect(() => {
        loadUsers();
        //console.log("useEffect called");
    }, []);

    
 const loadUsers = async () => {
    const result = await axios.get("http://localhost:8080/users");
    console.log(result.data);
    setUsers(result.data);
}

    const deleteUser = async (id) => {
        await axios.delete(`http://localhost:8080/user/${id}`);
        loadUsers();
    }

    const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.username.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
);
    return (
        <div className='container'>
            <div className='py-4'>
                <table className="table border shadow">
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Name</th>
                            <th scope="col">Username</th>
                            <th scope="col">Email</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            filteredUsers.map((user, index) => (
                                <tr>
                                    <th scope="row">{index + 1}</th>
                                    <td>{user.name}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <Link to={`/viewuser/${user.Id}`} className='btn btn-primary mx-2'>
                                            View
                                        </Link>
                                        <Link to={`/edituser/${user.Id}`} className='btn btn-primary mx-2'>
                                            Edit
                                        </Link>
                                        <button className='btn btn-danger mx-2' onClick={() => deleteUser(user.Id)}>Delete</button>
                                    </td>
                                </tr>
                            ))

                        }

                    </tbody>
                </table>
            </div>
        </div>
    )
}
