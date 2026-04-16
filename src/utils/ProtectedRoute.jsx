import { Navigate } from "react-router-dom"

const ProtectedRoute = ({ isAuth, children }) => {
    if (!isAuth) {
        console.log('ya wellah la dkhalti');
        return <Navigate to='/' />
    }
    return children
}

export default ProtectedRoute