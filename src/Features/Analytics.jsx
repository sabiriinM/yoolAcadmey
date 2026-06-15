import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import StatsCards from "./StatsCards";
import CoursePieChart from "../components/CoursePieChart";
import CourseBarChart from "../components/CourseBarChart";

export default function Analytics() {
  const [data, setData] = useState({
    totalUsers: 0,
    totalMessages: 0,
    totalDeleted: 0,
    courses: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics/analytics"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch analytics");
        }

        const result = await response.json();

        setData({
          totalUsers: result.totalUsers || 0,
          totalMessages: result.totalMessages || 0,
          totalDeleted: result.totalDeleted || 0,
          courses: result.courses || [],
        });
      } catch (err) {
        setError(err.message || "Something went wrong");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);
  return (
    <>
        <Sidebar/>
      <div className="sm:ml-64 sm:mt-6 mt-12 min-h-screen bg-slate-100">
      <main className="p-8">
        {loading ? (
          <div className="flex justify-center items-center h-[80vh]">
            <div className="text-center">
              <div className="h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

              <p className="mt-4 text-slate-600 font-medium">
                Loading Analytics...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-[80vh]">
            <div className="bg-white p-8 rounded-3xl shadow-lg text-center max-w-md w-full">
              <h2 className="text-2xl font-bold text-red-600">
                Error Loading Data
              </h2>

              <p className="mt-3 text-slate-600">{error}</p>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800">
                Analytics Dashboard
              </h1>

              <p className="mt-2 text-slate-500">
                Monitor users, messages and program statistics.
              </p>
            </div>

            {/* Stats */}
            <StatsCards data={data} />

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
              <CoursePieChart courses={data.courses} />
              <CourseBarChart courses={data.courses} />
            </div>

            {/* Summary */}
            <div className="bg-white rounded-3xl shadow-sm p-6 mt-8">
              <h2 className="text-xl font-bold text-slate-800 mb-3">
                Dashboard Summary
              </h2>

              <div className="flex flex-wrap gap-4 text-slate-600">
                <p>
                  Total Users:
                  <span className="font-semibold ml-2">
                    {data.totalUsers}
                  </span>
                </p>

                <p>
                  Total Messages:
                  <span className="font-semibold ml-2">
                    {data.totalMessages}
                  </span>
                </p>

                <p>
                  Deleted Messages:
                  <span className="font-semibold ml-2">
                    {data.totalDeleted}
                  </span>
                </p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  </>
  );
}