import { Library, Menu } from "lucide-react"
import "./style.css"
import { useNavigate } from "react-router-dom"

export function BottonBar() {
    const navigate = useNavigate()
    return (
        <div>
            <div id="bar">
                <button onClick={() => navigate("/home")}><Menu color="black" size={35} /></button>
                <button onClick={() => navigate("/myBooks")}><Library color="black" size={35} /></button>
            </div>
        </div>
    )
}