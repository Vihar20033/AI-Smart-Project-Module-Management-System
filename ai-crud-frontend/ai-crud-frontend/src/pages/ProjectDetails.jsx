import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {api} from "../utils/api"; // Updated import

export default function ProjectDetails() {
  const { id } = useParams(); // projectId
  const [modules, setModules] = useState([]);
  const [moduleName, setModuleName] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchModules = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/api/modules/project/${id}`);
      setModules(res.data);
    } catch (err) {
      alert("❌ Failed to fetch modules");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules();
  }, [id]);

  const createModule = async (e) => {
    e.preventDefault();
    if (!moduleName.trim()) return alert("Enter module name");

    try {
      await api.post(`/api/modules`, {
        projectId: Number(id),
        moduleName,
        schemaJson: JSON.stringify({
          moduleName,
          fields: [
            { name: "name", type: "text" },
            { name: "createdAt", type: "date" },
          ],
        }),
      });

      setModuleName("");
      fetchModules();
      alert("✅ Module created!");
    } catch (err) {
      console.log(err);
      alert("❌ Module create failed");
    }
  };

  return (
    <div className="p-5 bg-gray-900 min-h-screen text-white">
      <h2 className="text-2xl font-bold mb-4">📌 Project Details (Project ID: {id})</h2>

      <div className="mb-4">
        <Link to="/dashboard" className="text-blue-400 mr-4">⬅ Back to Dashboard</Link>
        <Link to="/ai" className="text-blue-400">🤖 AI Generate Module</Link>
      </div>

      <hr className="mb-4" />

      <h3 className="text-xl font-semibold mb-4">✅ Create Module</h3>
      <form onSubmit={createModule} className="flex gap-3 mb-4">
        <input
          value={moduleName}
          onChange={(e) => setModuleName(e.target.value)}
          placeholder="Module name e.g. Employee"
          className="p-2 rounded bg-gray-700 w-64"
        />
        <button className="p-2 bg-green-600 rounded">Create</button>
      </form>

      <hr className="mb-4" />

      <h3 className="text-xl font-semibold mb-4">📦 Modules List</h3>

      {loading && <p>Loading...</p>}

      {!loading && modules.length === 0 && <p>No modules found</p>}

      <ul className="mt-4">
        {modules.map((m) => (
          <li key={m.id} className="mb-2">
            <b>{m.moduleName}</b>{" "}
            <Link to={`/module/${m.id}`} className="text-blue-400 ml-3">
              Open ➜
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}