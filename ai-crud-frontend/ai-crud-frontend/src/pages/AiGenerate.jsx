import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {api} from "../utils/api"; // Updated import

export default function AiGenerate() {
  const [projectId, setProjectId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const generateModule = async () => {
    if (!projectId.trim()) return alert("Enter Project ID");
    if (!prompt.trim()) return alert("Enter prompt");

    try {
      setLoading(true);

      // ✅ call backend AI endpoint
      const res = await api.post(`/api/ai/generate-module`, {
        projectId: Number(projectId),
        prompt,
      });

      alert("✅ AI Module Created!");
      console.log("AI result:", res.data);

      // ✅ after module created you can redirect back to project
      navigate(`/project/${projectId}`);
    } catch (err) {
      console.log(err);

      // if Gemini quota finished
      if (err?.response?.status === 429) {
        alert("⚠ Gemini quota exceeded. Try after some time.");
      } else {
        alert("❌ Failed to generate module");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 bg-gray-900 min-h-screen text-white">
      <h2 className="text-2xl font-bold mb-4">🤖 AI Generate Module</h2>

      <div className="mb-4">
        <Link to="/dashboard" className="text-blue-400">⬅ Dashboard</Link>
      </div>

      <div className="max-w-md flex flex-col gap-4">
        <input
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          placeholder="Project ID (example: 1)"
          className="p-3 rounded bg-gray-700"
        />

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Prompt example: create employee module with name, email, salary"
          rows={5}
          className="p-3 rounded bg-gray-700"
        />

        <button onClick={generateModule} className="p-3 bg-blue-600 rounded">
          {loading ? "Generating..." : "Generate Module"}
        </button>
      </div>
    </div>
  );
}