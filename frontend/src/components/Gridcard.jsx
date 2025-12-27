import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import codeImg from "../images/code.png";
import deleteImg from "../images/delete.png";
import { api_base_url } from "../helper";

const GridCard = ({ item, refreshProjects }) => {
  const [isDeleteModelShow, setIsDeleteModelShow] = useState(false);
  const navigate = useNavigate();

  const deleteProject = async () => {
    const userId = localStorage.getItem("userId");
    const res = await fetch(api_base_url + "/deleteProject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        projId: item._id, // ✅ correct field
      }),
    });

    const data = await res.json();
    if (data.success) {
      alert("Project deleted!");
      setIsDeleteModelShow(false);
      if (refreshProjects) refreshProjects(); // ✅ refresh project list
    } else {
      alert(data.message);
    }
  };

  return (
    <>
      {/* Project Card */}
      <div
        onClick={() => navigate(`/editor/${item._id}`)}
        className="gridcard relative bg-gradient-to-br from-gray-900 to-gray-800 
        w-[270px] h-[200px] cursor-pointer rounded-2xl p-[15px] shadow-lg 
        hover:shadow-xl hover:scale-105 transition-transform duration-300 
        backdrop-blur-lg border border-white/10"
      >
        {/* Icon / Thumbnail */}
        <div className="flex items-center justify-center h-[90px] w-[90px] bg-white/10 rounded-xl mb-3">
          <img className="w-[60px]" src={codeImg} alt="project" />
        </div>

        {/* Project Title */}
        <h3 className="text-[20px] font-bold text-white line-clamp-1">
          {item.title}
        </h3>

        {/* Footer with Date & Delete */}
        <div className="flex items-center justify-between mt-3">
          <p className="text-gray-400 text-sm">
            {new Date(item.date).toDateString()}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsDeleteModelShow(true);
            }}
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition"
          >
            <img className="w-[20px]" src={deleteImg} alt="delete" />
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModelShow && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm">
          <div className="w-[90%] max-w-md bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl text-center animate-scaleIn">
            <h3 className="text-2xl font-bold text-white mb-4">
              ⚠️ Delete Project
            </h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete <br />
              <span className="font-semibold text-red-400">{item.title}</span>?
              <br />
              This action cannot be undone.
            </p>

            <div className="flex w-full gap-3">
              <button
                onClick={deleteProject}
                className="flex-1 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-700 hover:opacity-90 transition text-white font-semibold"
              >
                Delete
              </button>
              <button
                onClick={() => setIsDeleteModelShow(false)}
                className="flex-1 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-white font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GridCard;
