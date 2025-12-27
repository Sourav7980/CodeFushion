import React, { useEffect, useState } from "react";
import EditorNavbar from "../components/EditorNavbar";
import Editor from "@monaco-editor/react";
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { AiOutlineExpandAlt } from "react-icons/ai";
import { api_base_url } from "../helper";
import { useParams } from "react-router-dom";

const Editior = () => {
  const [tab, setTab] = useState("html");
  const [isLightMode, setIsLightMode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [htmlCode, setHtmlCode] = useState("<h1>Hello world</h1>");
  const [cssCode, setCssCode] = useState("body { background-color: #f4f4f4; }");
  const [jsCode, setJsCode] = useState("// some comment");
  const [pythonCode, setPythonCode] = useState("# Write Python code here");
  const [saveStatus, setSaveStatus] = useState("");
  const { projectID } = useParams();

  // Live Preview
  const run = () => {
    const iframe = document.getElementById("iframe");

    if (tab === "python") {
      iframe.srcdoc = `
        <pre style="padding:20px;font-family:monospace;">
          Python execution is not supported yet 🐍
        </pre>`;
      return;
    }

    iframe.srcdoc =
      htmlCode +
      `<style>${cssCode}</style>` +
      `<script>${jsCode}</script>`;
  };

  useEffect(() => {
    const timeout = setTimeout(run, 250);
    return () => clearTimeout(timeout);
  }, [htmlCode, cssCode, jsCode, pythonCode, tab]);

  // Load project data
  useEffect(() => {
    fetch(api_base_url + "/getProject", {
      mode: "cors",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: localStorage.getItem("userId"),
        projId: projectID,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.project) {
          setHtmlCode(data.project.htmlCode);
          setCssCode(data.project.cssCode);
          setJsCode(data.project.jsCode);
          setPythonCode(data.project.pythonCode || "# Write Python code here");
        } else {
          alert("Failed to load project");
        }
      })
      .catch(() => alert("Error loading project"));
  }, [projectID]);

  // Manual Save
  const handleSave = () => {
    setSaveStatus("Saving...");

    fetch(api_base_url + "/updateProject", {
      mode: "cors",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: localStorage.getItem("userId"),
        projId: projectID,
        htmlCode,
        cssCode,
        jsCode,
        pythonCode,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setSaveStatus(data.success ? "Saved ✓" : "Save failed ❌");
        setTimeout(() => setSaveStatus(""), 2500);
      })
      .catch(() => {
        setSaveStatus("Save failed ❌");
        setTimeout(() => setSaveStatus(""), 2500);
      });
  };

  // Ctrl + S Save
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey && event.key === "s") {
        event.preventDefault();
        handleSave();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <>
      <EditorNavbar
        htmlCode={htmlCode}
        cssCode={cssCode}
        jsCode={jsCode}
        pythonCode={pythonCode}
        projectName="My First Project"
      />

      <div className="flex flex-col h-[calc(100vh-60px)] bg-[#121212]">

        {/* Top Tools Row */}
        <div className="flex justify-between items-center px-4 py-2 bg-[#181818] border-b border-[#2a2a2a]">

          {/* Tabs */}
          <div className="flex gap-2">
            {["html", "css", "js", "python"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1 rounded-md text-sm font-medium transition-all duration-300
                  ${
                    tab === t
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md"
                      : "bg-[#252525] text-gray-300 hover:bg-[#333]"
                  }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-4">

            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-md text-sm font-semibold hover:opacity-90 shadow-md"
            >
              Save
            </button>

            <span className="text-sm text-gray-400">{saveStatus}</span>

            {/* Theme toggle */}
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="p-2 rounded-md bg-[#242424] hover:bg-[#333] transition"
            >
              {isLightMode ? <MdDarkMode size={18} /> : <MdLightMode size={18} />}
            </button>

            {/* Expand */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-md bg-[#242424] hover:bg-[#333] transition"
            >
              <AiOutlineExpandAlt size={18} />
            </button>
          </div>
        </div>

        {/* Editor + Preview Row */}
        <div className="flex flex-1 overflow-hidden">

          {/* Code Editor */}
          <div
            className={`transition-all duration-300 ${
              isExpanded ? "w-full" : "w-1/2"
            }`}
          >
            <Editor
              height="100%"
              theme={isLightMode ? "vs-light" : "vs-dark"}
              language={
                tab === "html"
                  ? "html"
                  : tab === "css"
                  ? "css"
                  : tab === "js"
                  ? "javascript"
                  : "python"
              }
              value={
                tab === "html"
                  ? htmlCode
                  : tab === "css"
                  ? cssCode
                  : tab === "js"
                  ? jsCode
                  : pythonCode
              }
              onChange={(val) => {
                if (tab === "html") setHtmlCode(val || "");
                if (tab === "css") setCssCode(val || "");
                if (tab === "js") setJsCode(val || "");
                if (tab === "python") setPythonCode(val || "");
              }}
            />
          </div>

          {/* Preview */}
          {!isExpanded && (
            <iframe
              id="iframe"
              className="w-1/2 h-full bg-white border-l border-gray-800"
              title="output"
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Editior;
