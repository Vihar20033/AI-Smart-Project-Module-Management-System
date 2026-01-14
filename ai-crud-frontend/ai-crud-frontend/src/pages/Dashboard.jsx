import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const nav = useNavigate();

  const fetchProjects = async () => {
    const res = await api.get("/api/projects");
    setProjects(res.data);
  };

  const createProject = async () => {
    await api.post("/api/projects", { name });
    setName("");
    fetchProjects();
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">My SaaS Dashboard</h1>

      <div className="flex gap-3 mb-6">
        <input
          className="p-2 rounded bg-gray-700 w-[300px]"
          placeholder="New Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={createProject}
          className="bg-green-600 px-4 py-2 rounded"
        >
          + Create
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-gray-800 p-4 rounded cursor-pointer hover:bg-gray-700"
            onClick={() => nav(`/project/${p.id}`)}
          >
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-sm text-gray-400">Project ID: {p.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
