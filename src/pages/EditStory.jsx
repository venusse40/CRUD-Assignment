import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getStoryById, updateStory } from "../services/storyService";

function EditStory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStory();
  }, []);

  const loadStory = async () => {
    try {
      const story = await getStoryById(id);
      setAuthorName(story.authorName);
      setContent(story.content);
    } catch (err) {
      console.error(err);
      setError("Failed to load story.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateStory(id, { authorName, content });
      alert("Story Updated");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Failed to update story.");
    }
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Edit Story</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Author Name"
          style={{
            display: "block",
            width: "100%",
            marginBottom: "12px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #444",
          }}
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Story Content"
          rows={5}
          style={{
            display: "block",
            width: "100%",
            marginBottom: "16px",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #444",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Update Story
        </button>

        <Link to="/">Cancel</Link>
      </form>
    </div>
  );
}

export default EditStory;