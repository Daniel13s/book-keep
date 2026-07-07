import { useEffect, useState } from "react"
import { Input } from "../../../components/Input" 
import { ChevronDown, ChevronUp, Search } from "lucide-react"
import "./style.css"
import axios from "axios"
import type { IBook } from "../book.interface"
import { BottonBar } from "../../../components/BottonBar"
import { useNavigate } from "react-router-dom"

export function SearchLayout() {
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState('')
    const [books, setBooks] = useState<IBook[]>([])
    const [searchActive, setSearchActive] = useState(false)
    const [page, setPage] = useState(1)

    const navigate = useNavigate()

    async function getBooks(category?: string) {
        await axios.get(`http://localhost:3333/book?limit=10&page=${page}${search ? `&search=${search}` : ""}${category ? `&category=${category}` : ""}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }).then((res) => {
            setBooks(res.data.books)
            setSearchActive(true)
            return
        }).catch((err) => {
            navigate("/")
            console.log(err)
            return 
        })
    }
    useEffect(() => {
        getBooks(category)
    }, [category, page])
    return (
        <div>
            <nav>
                <Input placeholder="Harry Potter" type="text" onChange={e => setSearch(e.target.value)} />
                <Search color="black" size={35} onClick={() => getBooks()} />
            </nav>
                <ul>
                        <li onClick={() => {
                            setCategory("comedia")
                        }}>Comédia</li>
                        <li onClick={() => {
                            setCategory("acao")
                        }}>Ação</li>
                        <li onClick={() => {
                            setCategory("romance")
                        }}>Romance</li>
                        <li onClick={() => {
                            setCategory("fantasia")
                        }}>Fantasia</li>
                        <li onClick={() => {
                            setCategory("suspense")
                        }}>Suspense</li>
                        <li onClick={() => {
                            setCategory("aventura")
                        }}>Aventura</li>
                    </ul>
            <ChevronUp onClick={() => setPage(page - 1)} color="white" size={30} />
            <section id="librarySearch">
                {books.map((book) => (
                    <div key={book.id} id="book">
                        <img src={book.imageUrl} alt={`Capa do livro ${book.title}`} />
                        <h2>{book.title}</h2>
                    </div>
                ))}
            </section>
            <ChevronDown onClick={() => setPage(page + 1)} color="white" size={30} />
            <BottonBar />
        </div>
    )
}