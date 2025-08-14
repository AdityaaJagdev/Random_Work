import { Link } from "react-router-dom";

export default function BlogCard({ id, image, title, blogger_name, description }) {
  return (
    <div className="border p-4 rounded">
      <img src={image} alt={title} className="w-full h-48 object-cover mb-2" />
      <h2 className="font-bold text-lg">{title}</h2>
      <p className="text-sm text-gray-500">By {blogger_name}</p>
      <p className="text-sm my-2">{description.slice(0, 80)}...</p>
      <Link to={`/blog/${id}`} className="text-blue-500">React More...</Link>
    </div>
  );
}