import { useState, useEffect } from "react";
import axios from "axios";
import "./Login.css"; 

export default function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3000/api/users");
    setUsers(res.data);
  };

  const addUser = async () => {
    if (!name || !email || !password) return alert("Preencha todos os campos!");

    await axios.post("http://localhost:3000/api/users", {
      name,
      email,
      password
    });

    setName("");
    setEmail("");
    setPassword("");

    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="login-container">
      <div className="login-card" style={{ maxWidth: "400px" }}>
        <h2>Cadastro de Usuários</h2>
       

        <input 
          placeholder="Nome" 
          value={name} 
          onChange={e => setName(e.target.value)} 
        />
        <input 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Senha" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
        />

        <button onClick={addUser}>Adicionar</button>

        <ul style={{ textAlign: "left", marginTop: "20px", maxHeight: "200px", overflowY: "auto" }}>
          {users.map(u => (
            <li key={u.id} style={{ padding: "6px 0", borderBottom: "1px solid #eee" }}>
              <strong>{u.name}</strong> - {u.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
