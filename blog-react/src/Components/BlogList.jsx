import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import axios from "axios";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [category, setCategory] = useState("");

  const fetchBlogs = async () => {
    const res = await axios.get(category ? `/blogs?category=${category}` : "/blogs");
    setBlogs(res.data);
  };

  useEffect(() => {
    fetchBlogs();
  }, [category]);

  return (
    <div className="p-4">
      <select onChange={(e) => setCategory(e.target.value)} className="border p-2 mb-4">
        <option value="">All</option>
        {['Entertainment', 'Technology', 'Sports', 'Business', 'Health', 'Science'].map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {blogs.map(blog => <BlogCard key={blog.id} {...blog} />)}
      </div>
    </div>
  );
}
