import { useState } from "react"
import { Input } from "../../../components/Input"
import "../style.css"
import {Eye, EyeClosed} from "lucide-react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

export function RegisterLayout() {
    const [passwordView, setPasswordView] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [err, setErr] = useState(false)
    const navigate = useNavigate()

    async function register() {
       await axios.post("http://localhost:3333/register", JSON.stringify({
        name,
        email,
        password
       }), {
        headers: {
            "Content-Type": "application/json"
        }
       }).then(() => {
        navigate("/")
       }).catch(() => {
        setErr(true)
       })
    }
    return (
        <div>
            <div id="auth">
                <h1>Book Keep</h1>
                <section>
                    <label htmlFor="Input">Name:</label>
                    <div>
                        <Input placeholder="Digite seu nome" type="text" onChange={(e) => setName(e.target.value)} />
                    </div>
                </section>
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
                    {err ? <p id="err">Usuario existente</p> : null}
                </section>
                <button onClick={() => register()} id="register">
                    Register
                </button>
                <p>
                    Caso possua uma conta, clique <a href="/">aqui</a>
                </p>
            </div>
        </div>
    )
}