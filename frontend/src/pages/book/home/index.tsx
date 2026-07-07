import { ChevronDown, ChevronUp, Search } from "lucide-react";
import "./style.css"
import { Line } from "../../../components/Line";
import { useEffect, useState } from "react";
import axios from "axios";
import type { IBook } from "../book.interface";
import { BottonBar } from "../../../components/BottonBar";
import { useNavigate } from "react-router-dom";

export function HomeLayout() {
    const [books, setBooks] = useState<IBook[]>([])
    const [page, setPage] = useState(1)
    const navigate = useNavigate()
    async function getBooks() {
        await axios.get(`http://localhost:3333/book?limit=10&page=${page}`,{
            headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
        }).then((res) => {
            setBooks(res.data.books)
        }).catch((err) => {
            console.log("Erro ao buscar os livros", err)
            navigate("/")
        })
    }
    useEffect(() => {
        getBooks()
    }, [page])
    return (
        <div>
            <nav>
                <a href="/home">
                    <h1>Book Keep</h1>
                </a>
                <a href="/search">
                    <Search color="white" size={30} />
                </a>
            </nav>
            <Line />
            <ChevronUp onClick={() => setPage(page - 1)} color="white" size={30} />
            <section id="library">
                {
                    books.map((book) => (
                        <div key={book.id} id="book" onClick={() => navigate(`/book?id=${book.id}`)}>
                            <img src={book.imageUrl} alt={`Capa do livro ${book.title}`} />
                            <h2>{book.title}</h2>
                        </div>
                    ))
                }
            </section>
            <ChevronDown onClick={() => setPage(page + 1)} color="white" size={30} />
            <BottonBar />
        </div>
    )
}