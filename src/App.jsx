import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AddTask from "./Pages/AddTask";
import TaskDetails from "./Pages/TaskDetails";
import NotFound from "./Pages/NotFound";
import Navbar from "./components/Navbar";
import useFetchTodos from "./hooks/useFetchTodos";

function App() {
  const { loading, error, task } = useFetchTodos();
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home loading={loading} error={error} task={task} />}
        />
        <Route path="/About" element={<About />} />
        <Route path="/add" element={<AddTask />} />
        <Route path="/task/:id" element={<TaskDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
