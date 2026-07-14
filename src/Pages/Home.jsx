import TaskCard from "../components/TaskCard";
import { useState } from "react";

function Home({ loading, error, task }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error: We could not fetch the tasks.</h1>;
  }

  return (
    <div>
      <input type="text" placeholder="Search Task" onChange={handleChange} />
      {/* ? null safety operator */}
      {task
        .filter((todo) =>
          todo.todo.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .map((todo) => (
          <TaskCard key={todo.id} todo={todo} />
        ))}
    </div>
  );
}

export default Home;
