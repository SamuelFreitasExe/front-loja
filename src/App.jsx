import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Users from "./pages/Users";
import Login from "./pages/login";
import Courses from "./pages/courses";
import Galeria from "./pages/galeria";
import Home from "./pages/home";
import Payment from "./pages/payment";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Redireciona a raiz para /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        <Route path="/users" element={<Users />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/galeria" element={<Galeria/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/payment" element={<Payment/>}/>
        
        {/* Qualquer rota desconhecida vai para /home */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
