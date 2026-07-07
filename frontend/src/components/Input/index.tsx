import "./style.css"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export function Input({placeholder, type, onChange} : InputProps) {
    return (
        <input placeholder={placeholder} type={type} onChange={onChange} />
    )
}