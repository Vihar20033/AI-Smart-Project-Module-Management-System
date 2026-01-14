import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"; // Added useParams
import {api} from "../utils/api"; // Updated import

export default function ModuleDetails() {
  const { id } = useParams(); // moduleId

  const [module, setModule] = useState(null);
  const [schema, setSchema] = useState(null);

  const [formData, setFormData] = useState({});
  const [records, setRecords] = useState([]);

  const [loading, setLoading] = useState(false);
  const [selectedRecordId, setSelectedRecordId] = useState(null);

  // ✅ Fetch module info
  const fetchModule = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/api/modules/${id}`);
      setModule(res.data);
      if (res.data.schemaJson) {
        setSchema(JSON.parse(res.data.schemaJson));
      }
    } catch (err) {
      alert("❌ Failed to fetch module");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch records list
  const fetchRecords = async () => {
    try {
      const res = await api.get(`/api/records/module/${id}`);
      setRecords(res.data);
    } catch (err) {
      alert("❌ Failed to fetch records");
    }
  };

  useEffect(() => {
    fetchModule();
    fetchRecords();
  }, [id]);

  // ✅ Handle dynamic form input
  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Create / Update record
  const saveRecord = async (e) => {
    e.preventDefault();

    if (!schema?.fields) return alert("Schema not loaded");

    try {
      const payload = { moduleId: Number(id), dataJson: JSON.stringify(formData) };
      if (selectedRecordId) {
        await api.put(`/api/records/${selectedRecordId}`, payload);
        alert("✅ Record updated!");
      } else {
        await api.post(`/api/records`, payload);
        alert("✅ Record created!");
      }
      setFormData({});
      setSelectedRecordId(null);
      fetchRecords();
    } catch (err) {
      alert("❌ Failed to save record");
    }
  };

  // ✅ Delete record
  const deleteRecord = async (recordId) => {
    if (!window.confirm("Delete this record?")) return;

    try {
      await api.delete(`/api/records/${recordId}`);
      fetchRecords();
      alert("✅ Record deleted!");
    } catch (err) {
      alert("❌ Failed to delete record");
    }
  };

  // ✅ Load record into form for editing
  const editRecord = (r) => {
    try {
      const data = JSON.parse(r.dataJson);
      setFormData(data);
      setSelectedRecordId(r.id);
    } catch (e) {
      alert("❌ Invalid record data");
    }
  };

  const cancelEdit = () => {
    setSelectedRecordId(null);
    setFormData({});
  };

  return (
    <div className="p-5 bg-gray-900 min-h-screen text-white">
      <h2 className="text-2xl font-bold mb-4">📌 Module Details (Module ID: {id})</h2>

      <div className="mb-4">
        <Link to="/dashboard" className="text-blue-400">⬅ Dashboard</Link>
      </div>

      {loading && <p>Loading...</p>}

      {module && (
        <>
          <p className="mb-4">
            <b>Module Name:</b> {module.moduleName}
          </p>
          <hr className="mb-4" />

          <h3 className="text-xl font-semibold mb-4">📝 Dynamic Record Form</h3>

          {!schema?.fields && (
            <p className="text-red-500 mb-4">
              ❌ schemaJson invalid or not found
            </p>
          )}

          {schema?.fields && (
            <form
              onSubmit={saveRecord}
              className="flex flex-col gap-4 max-w-md mb-6"
            >
              {schema.fields.map((field) => (
                <div key={field.name}>
                  <label className="block font-semibold mb-1">
                    {field.name}
                  </label>
                  <input
                    type={field.type === "number" ? "number" : "text"}
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="p-2 rounded bg-gray-700 w-full"
                  />
                </div>
              ))}

              <button className="p-3 bg-blue-600 rounded">
                {selectedRecordId ? "Update Record" : "Create Record"}
              </button>

              {selectedRecordId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="p-3 bg-gray-600 rounded"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          )}

          <hr className="mb-4" />

          <h3 className="text-xl font-semibold mb-4">📋 Records List</h3>

          {records.length === 0 && <p>No records found</p>}

          {records.map((r) => (
            <div
              key={r.id}
              className="border border-gray-600 p-4 mb-4 rounded"
            >
              <p className="mb-2">
                <b>Record ID:</b> {r.id}
              </p>

              <pre className="bg-gray-800 p-3 rounded mb-4 overflow-auto">
                {r.dataJson}
              </pre>

              <button
                onClick={() => editRecord(r)}
                className="mr-3 p-2 bg-yellow-600 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteRecord(r.id)}
                className="p-2 bg-red-600 rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}