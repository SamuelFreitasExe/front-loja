import { useState, useEffect } from "react";
import axios from "axios";
import './Courses.css';


export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [pdf, setPdf] = useState(null);

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:3000/api/courses");
    setCourses(res.data);
  };

  const addCourse = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("pdf", pdf);

    await axios.post("http://localhost:3000/api/courses", formData);

    setTitle("");
    setDescription("");
    setPrice("");
    setPdf(null);

    fetchCourses();
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div>
      <h1>📚 Adiconar Cursos</h1>

      <input placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Descrição" value={description} onChange={e => setDescription(e.target.value)} />
      <input placeholder="Preço" type="number" value={price} onChange={e => setPrice(e.target.value)} />
      <input type="file" onChange={e => setPdf(e.target.files[0])} />

      <button onClick={addCourse}>Adicionar Curso</button>

      <hr />

      <ul>
        {courses.map(c => (
          <li key={c.id}>
            <b>{c.title}</b> - R$ {c.price} <br />
            {c.description} <br />
            {c.pdf_path && (
              <a href={`http://localhost:3000/uploads/${c.pdf_path}`} target="_blank">
                📄 Baixar PDF
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
