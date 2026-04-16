import { useState } from "react"
import Button from "./components/Button"
import Input from "./components/Input"
import users from "../data/db"
import { useNavigate } from "react-router-dom"
import Message from "./components/Message"
import userAuthStore from "../store/loginRecord"

const Login = () => {
    const login = userAuthStore((state) => state.login);
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        if (!email || !password) {
            setMessage('All Fileds are obligtory.');
            return
        }

        const userData = users.find((ele) => ele.email === email && ele.password === password);

        if (userData) {
            login(userData);
            if (userData.role === 'admin') {
                navigate('/admin');
                return
            } else if (userData.role === 'user') {
                navigate('/user');
                return
            }
        } else {
            setMessage('Invalid credentials');
        }
    }

    return (
        <form style={{ fontFamily: 'sans-serif', border: '1px solid black ', padding: '13px', width: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }} onSubmit={handleSubmit} className="login-form">
            <h3 style={{ textAlign: 'center' }}>Login</h3>
            <Message message={message} type='error' />
            <Input
                labelText='Email : '
                inputType='email'
                name={email}
                holder='Enter your email'
                change={setEmail}
            />
            <Input
                labelText='Password : '
                inputType='password'
                name={password}
                holder='Enter your password'
                change={setPassword}
            />
            <Button buttonType='submit' buttonName='Login' handle={handleSubmit} />
        </form>
    )
}

export default Login