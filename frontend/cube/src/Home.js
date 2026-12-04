import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';

function Home()
{
    const navigate = useNavigate()
    const [role, setRole] = useState("")
    const [password, setPassword] = useState("")
    const checkAdmin = async () =>
    {
        try
        {
            const res = await axios.post(
                "http://localhost:3500/admin",
                {
                    password: password
                }
            )
            alert(res.data.message)
            navigate("/main/admin")
        }
        catch(err)
        {
            alert("Incorrect Passcode")
        }
    }
    const selectRole = (e) =>
    {
         const selectedRole = e.target.value
        setRole(selectedRole)
        if(selectedRole === "user")
        {
            navigate("/main/user")
        }
    }
    return(
        <div>
            <h2>Welcome to Shopping Management System</h2>
            <h3>Select Your Role</h3>
            <select
                value={role}
                onChange={selectRole}>
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
            </select>
            {role === "admin" &&
            <div>
                <br />
                <input
                    type="password"
                    placeholder="Enter 4-digit Passcode"
                    maxLength="4"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={checkAdmin}>Enter</button>
            </div>
    
            }
        </div>
    )
}

export default Home;