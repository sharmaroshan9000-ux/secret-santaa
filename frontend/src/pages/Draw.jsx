
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Draw() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const token = localStorage.getItem("token");

  // CHECK PREVIOUSLY REVEALED RESULT
  useEffect(() => {
    const fetchMyAssignment = async () => {
      try {
        const response = await API.get("/assignments/my", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.revealed) {
          setRecipient(response.data.recipient);
          setRevealed(true);
          setMessage(response.data.message);
        } else {
          setMessage(response.data.message);
        }

      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to check assignment"
        );
      }
    };

    if (token) {
      fetchMyAssignment();
    } else {
      navigate("/login");
    }
  }, []);

  // REVEAL ASSIGNMENT
  const handleDraw = async () => {
    try {
      setLoading(true);
      setMessage("");

      const response = await API.post(
        "/assignments/reveal",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setRecipient(response.data.recipient);
      setRevealed(true);
      setMessage(response.data.message);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to reveal assignment"
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>🎅 Secret Santa</h1>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="admin-section">
        <h2>Welcome, {user?.name || "Participant"}! 🎄</h2>

        <p>Your Secret Santa journey starts here!</p>

        <h3>🎁 Discover your Secret Santa recipient</h3>

        {!revealed && (
          <button
            className="generate-btn"
            onClick={handleDraw}
            disabled={loading}
          >
            {loading ? "Loading..." : "Draw My Name"}
          </button>
        )}

        {message && <p>{message}</p>}

        {revealed && (
          <div className="admin-card">
            <h2>🎉 You got...</h2>
            <h1>🎁 {recipient}</h1>
            <p>Keep it a secret! 🤫</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Draw;
