import React from 'react'
import userAuthStore from "../store/loginRecord"
import { useNavigate } from "react-router-dom"

const UserDashboard = () => {
    const navigate = useNavigate();
    const logout = userAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        navigate('/login');
    }
    return (
        <div>
            <h3> UserDashboard</h3>
            <ul>
                <li><a href="#" onClick={handleLogout}>logout</a></li>
            </ul>
        </div>
    )
}

export default UserDashboard