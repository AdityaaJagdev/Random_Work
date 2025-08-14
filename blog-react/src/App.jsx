import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogList from "./Components/BlogList";
import AddBlog from "./Components/AddBlog";
import BlogDetails from "./Components/BlogDetails";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/add" element={<AddBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
    </BrowserRouter>
  );
}