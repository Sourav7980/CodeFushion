import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import ListCard from "../components/Listcard";
import GridCard from "../components/Gridcard";
import { api_base_url } from "../helper";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [projTitle, setProjTitle] = useState("");
  const [isCreateModal, setIsCreateModal] = useState(false);
  const [isGridLayout, setIsGridLayout] = useState(true);
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();

  const filteredProjects = projects.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchProjects = () => {
    fetch(api_base_url + "/getProjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: localStorage.getItem("userId") }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setProjects(data.projects);
      });
  };

  const fetchUser = () => {
    fetch(api_base_url + "/getUserDetails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: localStorage.getItem("userId") }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUserData(data.user);
      });
  };

  useEffect(() => {
    fetchProjects();
    fetchUser();
  }, []);

  const createProject = () => {
    if (!projTitle.trim()) {
      alert("Please enter a project title.");
      return;
    }

    fetch(api_base_url + "/createProject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: projTitle,
        userId: localStorage.getItem("userId"),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setIsCreateModal(false);
          setProjTitle("");
          navigate(`/editor/${data.projectId}`);
        }
      });
  };

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Navbar */}
      <Navbar isGridLayout={isGridLayout} setIsGridLayout={setIsGridLayout} />

      <div className="relative z-10 px-[100px] py-[60px]">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-yellow-400 drop-shadow-lg">
              Hello, {userData ? userData.username : "Developer"} 👋
            </h1>
            <p className="text-gray-300 mt-1">
              Let’s build something incredible today!
            </p>
          </div>

          {/* Search + View Toggle */}
          <div className="flex items-center gap-3">

            <div className="w-[280px] bg-[#111]/70 border border-gray-700 rounded-lg overflow-hidden shadow">
              <input
                className="w-full bg-transparent text-white px-4 py-2 outline-none"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              onClick={() => setIsGridLayout(!isGridLayout)}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg transition"
            >
              {isGridLayout ? "List View 📃" : "Grid View 🔲"}
            </button>
          </div>
        </div>

        {/* Project Section */}
        <div className="bg-black/60 border border-gray-700 rounded-xl p-6 shadow-2xl">

          {isGridLayout ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((item, i) => (
                  <GridCard key={i} item={item} refreshProjects={fetchProjects} />
                ))
              ) : (
                <p className="text-gray-400">No projects found.</p>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((item, i) => (
                  <ListCard key={i} item={item} refreshProjects={fetchProjects} />
                ))
              ) : (
                <p className="text-gray-400">No projects found.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Floating Create Button */}
      <button
        onClick={() => setIsCreateModal(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-yellow-500 hover:bg-yellow-400 text-black rounded-full text-4xl flex items-center justify-center shadow-xl transition transform hover:scale-110"
      >
        +
      </button>

      {/* Modal */}
      {isCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">
          <div className="w-[90%] max-w-md bg-[#111] border border-gray-700 p-6 rounded-xl shadow-xl">

            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
              Create New Project
            </h2>

            <div className="bg-[#000] border border-[#333] rounded-lg mb-4 px-3 py-2">
              <input
                className="w-full bg-transparent text-white outline-none"
                placeholder="Project Title"
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={createProject}
                className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black py-2 rounded-lg transition font-semibold"
              >
                Create
              </button>

              <button
                onClick={() => setIsCreateModal(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
