import React, { useEffect, useState } from "react";
import { FaTrash, FaEnvelope, FaSearch } from "react-icons/fa";
import Sidebar from "./Sidebar";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");

  const fetchMessages = async () => {
    try {
    const res = await fetch("http://localhost:5000/api/contact");   
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Ma hubtaa inaad tirtirayso fariintan?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:5000/api/contact/${id}`, {
      method: "DELETE",
    });

      setMessages((prev) =>
        prev.filter((msg) => msg._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.fullName
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      msg.email
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-950">
      <Sidebar />

      <main className="flex-1 lg:ml-72 pt-20 lg:pt-6 p-4 md:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Messages
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all contact messages from users.
          </p>
        </div>

        {/* Stats + Search */}
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-5 border border-gray-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">
                  Total Messages
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {messages.length}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">
                <FaEnvelope />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-5 border border-gray-100 dark:border-slate-800">
            <div className="relative">
              <FaSearch className="absolute top-3.5 left-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search messages..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-slate-800">
          <table className="w-full">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-5 py-4 text-left">
                  Name
                </th>
                <th className="px-5 py-4 text-left">
                  Email
                </th>
                <th className="px-5 py-4 text-left">
                  Program
                </th>
                <th className="px-5 py-4 text-left">
                  Message
                </th>
                <th className="px-5 py-4 text-left">
                  Date
                </th>
                <th className="px-5 py-4 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredMessages.length > 0 ? (
                filteredMessages.map((msg) => (
                  <tr
                    key={msg._id}
                    className="border-t dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-4">
                      {msg.fullName}
                    </td>

                    <td className="px-5 py-4">
                      {msg.email}
                    </td>

                    <td className="px-5 py-4">
                      {msg.program || "N/A"}
                    </td>

                    <td className="px-5 py-4 max-w-xs truncate">
                      {msg.message}
                    </td>

                    <td className="px-5 py-4">
                      {new Date(
                        msg.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() =>
                          deleteMessage(msg._id)
                        }
                        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg transition"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-gray-500"
                  >
                    No messages found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <div
                key={msg._id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-slate-800"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">
                      {msg.fullName}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {msg.email}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      deleteMessage(msg._id)
                    }
                    className="bg-red-500 text-white p-2 rounded-lg"
                  >
                    <FaTrash />
                  </button>
                </div>

                <p className="text-sm mb-2">
                  <span className="font-semibold">
                    Program:
                  </span>{" "}
                  {msg.program || "N/A"}
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  {msg.message}
                </p>

                <p className="text-xs text-gray-400">
                  {new Date(
                    msg.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 text-center">
              No messages found
            </div>
          )}
        </div>
      </main>
    </div>
  );
}