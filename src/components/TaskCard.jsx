import { Link } from "react-router";

function TaskCard({ todo }) {
  return (
    <div>
      <h3>{todo.id}</h3>
      <p>
        <Link to={`/task/${todo.id}`}>{todo.todo}</Link>
      </p>
      <p>{todo.completed ? "Completed" : "Not Completed"}</p>
    </div>
  );
}

export default TaskCard;
