import { Route, Routes } from "react-router-dom";
import Todo from "./presentation/components/Todo";

export default function App()
{
  return(
    <Routes>
      <Route path="/" element={<Todo />} />
    </Routes>
  )
}