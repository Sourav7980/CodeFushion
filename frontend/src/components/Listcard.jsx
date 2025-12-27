import React, { useState } from "react";
import codeImg from "../images/code.png";
import deleteImg from "../images/delete.png";
import { api_base_url } from "../helper";
import { useNavigate } from "react-router-dom";

const ListCard = ({ item, refreshProjects }) => {
  const navigate = useNavigate();
  const [isDeleteModelShow, setIsDeleteModelShow] = useState(false);

  // Delete project API call
  const deleteProj = async (id) => {
    const res = await fetch(api_base_url + "/deleteProject", {
      mode: "cors",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projId: id, // ✅ fixed (was progId before)
        userId: localStorage.getItem("userId"),
      }),
    });

    const data = await res.json();
    if (data.success) {
      alert("Project deleted!");
      setIsDeleteModelShow(false);
      if (refreshProjects) refreshProjects(); // ✅ refresh without reload
    } else {
      alert(data.message);
      setIsDeleteModelShow(false);
    }
  };

  return (
    <>
      {/* List Style Project Card */}
      <div
        className="listcard mb-3 flex items-center justify-between 
        w-full p-4 cursor-pointer rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 
        hover:shadow-md hover:scale-[1.01] transition-transform duration-300 
        backdrop-blur-lg border border-white/10"
      >
        {/* Left Section with Thumbnail + Info */}
        <div
          onClick={() => {
            navigate(`/editor/${item._id}`);
          }}
          className="flex items-center gap-3"
        >
          <div className="h-[55px] w-[55px] flex items-center justify-center bg-white/10 rounded-lg">
            <img className="w-[40px]" src={codeImg} alt="project" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white line-clamp-1">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm">
              Created on {new Date(item.date).toDateString()}
            </p>
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => setIsDeleteModelShow(true)}
          className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition"
        >
          <img className="w-[20px]" src={deleteImg} alt="delete" />
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModelShow && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm">
          <div className="w-[90%] max-w-md bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl text-center animate-scaleIn">
            <h3 className="text-2xl font-bold text-white mb-4">
              ⚠️ Delete Project
            </h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-red-400">{item.title}</span>?
              <br />
              This action cannot be undone.
            </p>

            <div className="flex w-full gap-3">
              <button
                onClick={() => deleteProj(item._id)}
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

export default ListCard;
