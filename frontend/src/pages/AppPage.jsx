import React, { useEffect, useState } from "react";
import { Pencil, Trash2, Scale, XCircle } from "lucide-react";
import axios from "axios";

const AppPage = () => {
  const [text, setText] = useState("");
  const [quotes, setQuotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const getQuotes = async () => {
    const res = await axios.get("http://localhost:5000/api/quotes");
    setQuotes(res.data);
  };

  const handleAdd = async () => {
    if (!text.trim()) {
      alert("Please enter a quote");
    } else {
      await axios.post("http://localhost:5000/api/quotes", { text });
      setText("");
      getQuotes();
    }
  };

  const startEdit = (id, text) => {
    console.log(id, text);
    setEditingId(id);
    setEditingText(text);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await axios.delete(`http://localhost:5000/api/quotes/${id}`);
      getQuotes();
    }
  };

  const handleUpdate = async () => {
    if (!editingText.trim()) {
      alert("Please enter a quote to edit");
    } else {
      await axios.put(`http://localhost:5000/api/quotes/${editingId}`, {
        text: editingText,
      });
      setEditingId(null);
      setEditingText("");
      getQuotes();
    }
  };

  const handleCancel = async () => {
    setEditingId(null);
    setEditingText("");
  };

  useEffect(() => {
    getQuotes();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 px-4 py-12 md:py-10">
      <h1 className="text-2xl font-bold text-center text-[#6F36E8] mb-10">
        📝My Quotes App
      </h1>

      <div className="max-w-xl mx-auto flex gap-4 mb-10">
        <input
          type="text"
          placeholder="Type your quotes..."
          className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-4"
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="bg-[#6F36E8] text-white px-6 py-2 rounded-md hover:bg-[#5c2ec4]"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>

      <div className="max-w-xl mx-auto space-y-4">
        {quotes.map((q) => (
          <div
            key={q._id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col"
          >
            {editingId === q._id ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  onChange={(e) => setEditingText(e.target.value)}
                  value={editingText}
                  className="w-full px-3 py-2 border rounded-md"
                />

                <div className="flex gap-2">
                  <button
                    className="bg-green-500 px-3 py-2 text-white rounded-md flex items-center gap-1"
                    onClick={handleUpdate}
                  >
                    Save
                  </button>
                  <button
                    className="bg-gray-500 px-3 py-2 text-white rounded-md flex items-center gap-1"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full flex justify-between items-center">
                <p className="flex-1">{q.text}</p>
                <div className="flex gap-4">
                  <button
                    className="text-blue-600 hover:text-blue-800 flex gap-1 items-center"
                    onClick={() => startEdit(q._id, q.text)}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800 flex gap-1 items-center"
                    onClick={() => handleDelete(q._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppPage;
