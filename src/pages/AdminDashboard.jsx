import userAuthStore from "../store/loginRecord"
import { useNavigate } from "react-router-dom"

const AdminDashboard = () => {
    const navigate = useNavigate();
    const logout = userAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <div>
            <h1>AdminDashboard</h1>
            <ul>
                <li><a href="#">List users</a></li>
                <li><a href="#">archives</a></li>
                <li><a href="#">data</a></li>
                <li><a href="#" onClick={handleLogout}>logout</a></li>
            </ul>
        </div>
    )
}

export default AdminDashboard