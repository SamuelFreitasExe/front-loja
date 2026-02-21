import { useEffect, useState } from "react";
import axios from "axios";

export default function Galeria() {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.log("Erro ao buscar cursos", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Galeria de Cursos</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {courses.map(course => (
          <div key={course.id} style={{
            border: "1px solid #ccc",
            padding: 15,
            width: 250,
            borderRadius: 10
          }}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <p><b>Preço:</b> R$ {course.price}</p>

            {course.pdf_path && (
              <a
                href={`http://localhost:3000/coursesAdm/${course.pdf_path}`}
                target="_blank"
                rel="noreferrer"
              >
                📄 Ver PDF
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
