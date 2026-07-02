import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStories, deleteStory } from "../services/storyService";
import { useAuth } from "../context/AuthContext";

function StoryList() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const data = await getStories();
      setStories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this story?");
    if (!confirmDelete) return;
    try {
      await deleteStory(id);
      loadStories();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return (
    <div style={{ textAlign: "center", padding: "60px", color: "#fff", fontSize: "18px" }}>
      Loading stories...
    </div>
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>

      {/* Auth status banner */}
      <div style={{
        backdropFilter: "blur(10px)",
        backgroundColor: isAuthenticated ? "rgba(34,197,94,0.2)" : "rgba(255,255,255,0.15)",
        border: `1px solid ${isAuthenticated ? "rgba(34,197,94,0.4)" : "rgba(255,255,255,0.2)"}`,
        borderRadius: "12px",
        padding: "14px 20px",
        marginBottom: "30px",
        color: "#fff",
        fontSize: "14px",
        textAlign: "center",
      }}>
        {isAuthenticated
          ? "✅ Welcome back! You are logged in."
          : "👤 You are browsing as a guest."}
      </div>

      <h1 style={{ color: "#fff", textAlign: "center", marginBottom: "30px", fontSize: "32px", fontWeight: "700", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
        📚 All Stories
      </h1>

      {stories.length === 0 && (
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.7)", fontSize: "16px" }}>
          No stories yet. Be the first to add one!
        </p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
      }}>
        {stories.map((story) => (
          <div
            key={story.id}
            style={{
              backdropFilter: "blur(12px)",
              backgroundColor: "rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "16px",
              padding: "22px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              marginBottom: "4px",
            }}>
              👤
            </div>

            <h3 style={{ color: "#fff", fontSize: "16px", fontWeight: "700", margin: 0 }}>
              {story.authorName}
            </h3>

            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "14px", lineHeight: "1.6", margin: 0, flexGrow: 1 }}>
              {story.content}
            </p>

            <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
              <Link
                to={`/edit/${story.id}`}
                style={{
                  flex: 1,
                  padding: "8px",
                  backgroundColor: "rgba(59,130,246,0.7)",
                  color: "#fff",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: "600",
                  textAlign: "center",
                  backdropFilter: "blur(4px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                ✏️ Edit
              </Link>

              <button
                onClick={() => handleDelete(story.id)}
                style={{
                  flex: 1,
                  padding: "8px",
                  backgroundColor: "rgba(239,68,68,0.7)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "600",
                  backdropFilter: "blur(4px)",
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoryList;