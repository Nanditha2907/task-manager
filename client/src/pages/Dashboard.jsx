import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  PlusCircle,
  Trash2,
  CheckCircle,
  LogOut,
  Sparkles,
} from "lucide-react";

import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/tasks",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks([...tasks, res.data]);

      setFormData({
        title: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (id) => {
    try {
      const res = await API.put(
        `/tasks/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(
        tasks.map((task) =>
          task._id === id ? res.data : task
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex items-center gap-3">
            <Sparkles className="text-cyan-400" />
            Task Manager AI
          </h1>

          <p className="text-gray-400 mt-2 text-lg">
            Organize your workflow like a pro.
          </p>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition-all px-5 py-3 rounded-2xl shadow-lg shadow-red-500/30"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-gray-300 text-lg">
            Total Tasks
          </h2>

          <p className="text-4xl font-bold mt-2 text-cyan-400">
            {tasks.length}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-gray-300 text-lg">
            Completed
          </h2>

          <p className="text-4xl font-bold mt-2 text-green-400">
            {
              tasks.filter(
                (task) =>
                  task.status === "completed"
              ).length
            }
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-gray-300 text-lg">
            Pending
          </h2>

          <p className="text-4xl font-bold mt-2 text-yellow-400">
            {
              tasks.filter(
                (task) =>
                  task.status === "pending"
              ).length
            }
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl mb-10">
        <h2 className="text-3xl font-bold mb-6 text-cyan-400 flex items-center gap-2">
          <PlusCircle />
          Create New Task
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-black/30 border border-cyan-500/20 focus:border-cyan-400 outline-none p-4 rounded-2xl text-white"
          />

          <textarea
            name="description"
            placeholder="Describe your task"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-black/30 border border-cyan-500/20 focus:border-cyan-400 outline-none p-4 rounded-2xl text-white"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-cyan-500/30"
          >
            Add Task
          </button>
        </form>
      </div>

      {/* Tasks */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">
          Your Tasks
        </h2>

        {tasks.length === 0 ? (
          <div className="bg-white/10 border border-white/10 rounded-3xl p-10 text-center text-gray-400">
            No tasks available.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3
                    className={`text-2xl font-bold ${
                      task.status ===
                      "completed"
                        ? "line-through text-gray-500"
                        : "text-white"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <CheckCircle
                    className={`${
                      task.status ===
                      "completed"
                        ? "text-green-400"
                        : "text-gray-500"
                    }`}
                  />
                </div>

                <p
                  className={`mb-5 ${
                    task.status ===
                    "completed"
                      ? "line-through text-gray-500"
                      : "text-gray-300"
                  }`}
                >
                  {task.description}
                </p>

                <div className="flex justify-between items-center">
                  <span
                    className={`px-4 py-2 rounded-full text-sm border ${
                      task.status ===
                      "completed"
                        ? "bg-green-500/20 text-green-300 border-green-400/20"
                        : "bg-yellow-500/20 text-yellow-300 border-yellow-400/20"
                    }`}
                  >
                    {task.status}
                  </span>

                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        toggleStatus(task._id)
                      }
                      className="bg-cyan-500 hover:bg-cyan-600 transition-all px-4 py-2 rounded-xl"
                    >
                      Toggle
                    </button>

                    <button
                      onClick={() =>
                        deleteTask(task._id)
                      }
                      className="bg-red-500 hover:bg-red-600 transition-all p-3 rounded-xl shadow-lg shadow-red-500/30"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;