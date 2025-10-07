import React, { useRef, useState } from "react";

export default function ResumeUpload({ onSelect }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const accept =
    ".pdf,.doc,.docx,.txt,.md,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain";

  const choose = () => inputRef.current?.click();

  const handleFiles = (files) => {
    const f = files?.[0];
    if (!f) return;
    const ok =
      f.type.includes("pdf") ||
      f.type.includes("word") ||
      f.name.match(/\.(pdf|doc|docx|txt|md)$/i);
    if (!ok) {
      setError("Please upload a PDF, DOC/DOCX, TXT, or MD file.");
      return;
    }
    setError("");
    setFile(f);
    onSelect?.(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="resume-uploader">
      <div
        className="resume-drop"
        onClick={choose}
        onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; }}
        onDrop={onDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" ? choose() : null)}
        title="Click to choose a file or drop it here"
      >
        <div className="resume-drop-inner">
          <div className="resume-icon">⬆️</div>
          <div>
            <strong>Upload Resume</strong>
            <div className="help">PDF, DOC/DOCX, or TXT — click or drop</div>
          </div>
        </div>
        {file && (
          <div className="resume-file">
            <span className="badge">{file.name}</span>
            <span className="help">{Math.ceil(file.size / 1024)} KB</span>
          </div>
        )}
      </div>

      {error && <div className="help" style={{ color: "#b91c1c" }}>{error}</div>}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
