import {useEffect, useState} from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:1337/api/tasks");
      const result = await response.json();
      setTasks(result.data);
      setLoading(false);
    } catch (error) {
      console.error("Error al conectar con Strapi:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <p>Cargando tareas...</p>;

  return (
    <div className="App">
      <h1>Gestor de Tareas (Strapi + Vite)</h1>

      <div className="card-container">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task.id} className="task-card">
              <p>{task.attributes?.title || task.title}</p>
            </div>
          ))
        ) : (
          <p>No hay tareas pendientes 🚀</p>
        )}
      </div>
    </div>
  );
}

export default App;
