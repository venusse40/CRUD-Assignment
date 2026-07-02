import { useState } from "react";
import { createStory } from "../services/storyService";

function AddStory() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState(null);

  const showMessage = (text, color) => {
    setMessage({ text, color });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createStory({ authorName, content });
      setAuthorName("");
      setContent("");
      showMessage("✅ Story created successfully!", "#22c55e");
    } catch (err) {
      console.error(err);
      showMessage("❌ Failed to create story.", "#ef4444");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", padding: "20px" }}>
      <div style={{
        backdropFilter: "blur(16px)",
        backgroundColor: "rgba(255,255,255,0.18)",
        border: "1px solid rgba(255,255,255,0.25)",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "480px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
      }}>
        <h2 style={{ color: "#fff", textAlign: "center", marginBottom: "24px", fontSize: "26px", fontWeight: "700" }}>
          ✏️ Add New Story
        </h2>

        {message && (
          <div style={{
            padding: "12px 16px",
            marginBottom: "16px",
            backgroundColor: message.color,
            color: "#fff",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            textAlign: "center",
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Author Name"
            style={{
              display: "block", width: "100%", marginBottom: "14px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "14px", outline: "none",
            }}
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Story Content"
            rows={5}
            style={{
              display: "block", width: "100%", marginBottom: "20px",
              padding: "12px 16px", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.3)",
              backgroundColor: "rgba(255,255,255,0.15)",
              color: "#fff", fontSize: "14px", outline: "none", resize: "vertical",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%", padding: "12px",
              backgroundColor: "rgba(99,102,241,0.8)",
              color: "#fff", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "10px", cursor: "pointer",
              fontSize: "15px", fontWeight: "700",
              backdropFilter: "blur(4px)",
            }}
          >
            Save Story
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStory;