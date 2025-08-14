import axios from "axios";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function AddBlog() {
  const [form, setForm] = useState({ category: "Entertainment", title: "", blogger_name: "", image: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.length < 3 || form.blogger_name.length < 3 || form.description.length < 3) {
      alert("All fields must be at least 3 characters long!");
      return;
    }
    await axios.post("/blogs", form);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4">
      <select name="category" value={form.category} onChange={handleChange} className="border p-2">
        {['Entertainment', 'Technology', 'Sports', 'Business', 'Health', 'Science'].map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border p-2" required />
      <input name="blogger_name" value={form.blogger_name} onChange={handleChange} placeholder="Blogger Name" className="border p-2" required />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="border p-2" />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2" required />
      <button type="submit" className="bg-blue-500 text-white p-2">Submit</button>
    </form>
  );
}
