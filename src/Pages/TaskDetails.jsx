import { useParams } from "react-router";
import { useEffect,useState } from "react";

function TaskDetails() {
const {id} = useParams();

const [task, setTask] = useState({})

useEffect(() => {
  fetch(`https://dummyjson.com/todos/${id}`)
    .then((res) => res.json()) 
    .then ((json) => {
      setTask(json)
    }
)}, [id]);

  return (
    <div>
      <h1>{task.todo}</h1>
      <p>{task.completed? "Completed" : "Not Completed"}</p>
    </div>
  )
}

export default TaskDetails