import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Main from "./Main";

function App()
{
    return (
        <BrowserRouter>

            <nav style={{
                padding: "20px",
                background: "#263c63",
                display: "flex",
                gap: "25px"
            }}>

                <Link to="/register"
                    style={{color:"white"}}>
                    Register
                </Link>

                <Link to="/login"
                    style={{color:"white"}}>
                    Login
                </Link>

            </nav>

            <Routes>

                <Route
                    path="/"
                    element={<Register />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                 <Route
                     path="/main/*"
                    element={<Main />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
