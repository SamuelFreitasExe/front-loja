import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/home">Home</Link>|
      <Link to="/users">Novo Cadastro</Link> | 
         <Link to="/login">Login</Link>|
      <Link to="/courses">CoursesAdm</Link> | 
      <Link to="/galeria">Galeria</Link>|
      <Link to="/payment">Pagamentos</Link>| 
    </nav>
  );
}

