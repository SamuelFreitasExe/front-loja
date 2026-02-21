import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");       // Armazena o email digitado
  const [password, setPassword] = useState(""); // Armazena a senha digitada
  const [msg, setMsg] = useState("");           // Mensagem de erro ou sucesso

  const navigate = useNavigate(); // Hook do React Router para redirecionar

  const login = async () => {
    try {
      // 1️⃣ Envia email e senha para o backend
      const res = await axios.post("http://localhost:3000/api/login", {
        email,
        password,
      });

      // 2️⃣ Recebe o token JWT e os dados do usuário
      const { token, user } = res.data;

      // 3️⃣ Salva o token no localStorage para usar em requisições futuras
      localStorage.setItem("token", token);

      setMsg("✅ Login OK");
      console.log("Usuário logado:", user);
      
      const hasPaid = Number(user.paid) === 1;

      if (hasPaid) {
        navigate("/galeria");
      } else {
        alert("Você precisa realizar o pagamento para acessar a Galeria");
        navigate("/payment");
      }


    } catch (err) {
      // Se o login falhar, mostra mensagem de erro
      setMsg("❌ Email ou senha incorretos");
      console.log(err);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Bem-vindo 👋</h2>
        <p>Entre com sua conta</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Entrar</button>

        <span className="msg">{msg}</span>
      </div>
    </div>
  );
}
