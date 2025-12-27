import React from "react";
import logo from "../images/logo.png";
import { FiDownload } from "react-icons/fi";
import { jsPDF } from "jspdf";

const EditorNavBar = ({ htmlCode, cssCode, jsCode, pythonCode, projectName }) => {

  const handleDownload = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    doc.setFont("Courier", "normal");
    doc.setFontSize(12);

    // Title
    doc.text(`Project: ${projectName || "My Project"}`, 40, 40);
    let y = 70;

    // Helper function to add code sections
    const addSection = (title, code) => {
      const section = `// ===== ${title} =====`;
      const lines = doc.splitTextToSize(section + "\n" + code, 520);
      lines.forEach((line) => {
        if (y > 780) {
          doc.addPage();
          y = 50;
        }
        doc.text(line, 40, y);
        y += 14;
      });
      y += 20;
    };

    addSection("HTML", htmlCode);
    addSection("CSS", cssCode);
    addSection("JAVASCRIPT", jsCode);
    addSection("PYTHON", pythonCode);

    doc.save(`${projectName || "project_code"}.pdf`);
  };

  return (
    <div className="EditorNavBar flex items-center justify-between px-4 md:px-10 lg:px-16 h-[60px] bg-[#141414] border-b border-gray-800 shadow-sm">
      {/* Logo */}
      <div className="flex items-center">
        <img className="w-[110px] md:w-[130px] cursor-pointer" src={logo} alt="logo" />
      </div>

      {/* File Path */}
      <p className="text-sm md:text-base text-gray-300 truncate max-w-[40%] md:max-w-none">
        <span className="text-gray-400">File /</span>{" "}
        <span className="text-gray-100 font-medium">{projectName || "My First Project"}</span>
      </p>

      {/* Download Button */}
      <button
        title="Download Project"
        onClick={handleDownload}
        className="p-2 rounded-lg bg-[#1f1f1f] hover:bg-[#2a2a2a] text-white cursor-pointer transition flex items-center justify-center"
      >
        <FiDownload size={20} />
      </button>
    </div>
  );
};

export default EditorNavBar;
