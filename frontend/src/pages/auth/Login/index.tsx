import { useState } from "react"
import { Input } from "../../../components/Input"
import "../style.css"
import {Eye, EyeClosed} from "lucide-react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

export function LoginLayout() {
    const [passwordView, setPasswordView] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [err, setErr] = useState(false)
    const navigate = useNavigate()

    async function register() {
       await axios.post("http://localhost:3333/login", JSON.stringify({
        email,
        password
       }), {
        headers: {
            "Content-Type": "application/json"
        }
       }).then((res) => {
        localStorage.setItem('token', res.data.token)
        navigate("/home")
       }).catch(() => {
        setErr(true)
       })
    }
    return (
        <div>
            <div id="auth">
                <h1>Book Keep</h1>
                <section>
                    <label htmlFor="Input">Email:</label>
                    <Input placeholder="Digite seu email" type="email" onChange={(e) => setEmail(e.target.value)} />
                </section>
                <section>
                    <label id="labelPassword" htmlFor="Input">Password:</label>
                    <div id="password">
                        <Input placeholder="Digite sua senha" type={passwordView ? "text" : "password"} onChange={(e) => setPassword(e.target.value)} />
                        <button onClick={() => setPasswordView(passwordView ? false : true)}>
                            {passwordView ? <Eye color="white" size={30}/> : <EyeClosed color="white" size={30}/>}
                        </button>
                    </div>
                    {err ? <p id="err">Email ou senha incorretas</p> : null}
                </section>
                <button onClick={() => register()} id="register">
                    Logar
                </button>
                <p>
                    Caso não possua uma conta, clique <a href="/register">aqui</a>
                </p>
            </div>
        </div>
    )
}