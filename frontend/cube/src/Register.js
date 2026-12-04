
import React, { useState } from "react";
import axios from "axios";


function Register()
{
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) =>
    {
        e.preventDefault();

        try
        {
            const response = await axios.post(
                "http://localhost:3500/register",
                {
                    name,
                    email,
                    password
                }
            );

            alert(response.data.message);

            setName("");
            setEmail("");
            setPassword("");
        }
        catch (err)
        {
            alert(
                err.response?.data?.message ||
                "Registration Failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleRegister}>

                <h2>Registration</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    required
                />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;
