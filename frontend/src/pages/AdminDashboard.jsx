
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [participants, setParticipants] = useState([]);
  const [participantName, setParticipantName] = useState("");
  const [message, setMessage] = useState("");
  const [generating, setGenerating] = useState(false);
  const [starting, setStarting] = useState(false);
  const [assignmentsGenerated, setAssignmentsGenerated] = useState(false);
  const [drawingStarted, setDrawingStarted] = useState(false);

  const token = localStorage.getItem("token");

  // FETCH PARTICIPANTS
  const fetchParticipants = async () => {
    try {
      const response = await API.get("/participants", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setParticipants(response.data.participants);
    } catch (error) {
      console.error("Participant Error:", error.response?.data);
      setMessage(
        error.response?.data?.message || "Unable to load participants"
      );
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchParticipants();
  }, []);

  // ADD PARTICIPANT
  const handleAddParticipant = async (e) => {
    e.preventDefault();

    if (!participantName.trim()) {
      setMessage("Please enter participant name");
      return;
    }

    try {
      const response = await API.post(
        "/participants",
        { name: participantName },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data.message);
      setParticipantName("");
      fetchParticipants();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add participant"
      );
    }
  };

  // GENERATE ASSIGNMENTS
  const handleGenerateAssignments = async () => {
    try {
      setGenerating(true);
      setMessage("");

      const response = await API.post(
        "/assignments/generate",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setAssignmentsGenerated(true);
      setMessage(response.data.message);

    } catch (error) {
      console.error("Assignment Error:", error.response?.data);

      setMessage(
        error.response?.data?.message || "Assignment generation failed"
      );

    } finally {
      setGenerating(false);
    }
  };

  // START DRAWING
  const handleStartDrawing = async () => {
    try {
      setStarting(true);
      setMessage("");

      const response = await API.post(
        "/assignments/start",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setDrawingStarted(true);
      setMessage(response.data.message);

    } catch (error) {
      console.error("Start Drawing Error:", error.response?.data);

      setMessage(
        error.response?.data?.message || "Unable to start drawing"
      );

    } finally {
      setStarting(false);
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
        <h1>🎅 Secret Santa Admin</h1>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="admin-section">

        <h2>Welcome, Admin! 🎄</h2>

        <p>Manage your Secret Santa event here.</p>

        {message && <p className="message">{message}</p>}

        {/* ADD PARTICIPANTS */}
        <div className="admin-card">
          <h3>👥 Add Participants</h3>

          <form onSubmit={handleAddParticipant}>
            <input
              type="text"
              placeholder="Enter participant full name"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              required
            />

            <button type="submit">
              Add Participant
            </button>
          </form>
        </div>

        {/* PARTICIPANT LIST */}
        <div className="admin-card">
          <h3>📋 Participants ({participants.length})</h3>

          {participants.length === 0 ? (
            <p>No participants added yet.</p>
          ) : (
            <ul>
              {participants.map((participant) => (
                <li key={participant._id}>
                  {participant.name}
                  {participant.email ? " - Registered" : " - Not registered"}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* GENERATE ASSIGNMENTS */}
        <div className="admin-card">
          <h3>🎁 Generate Assignments</h3>

          <button
            className="generate-btn"
            onClick={handleGenerateAssignments}
            disabled={generating || assignmentsGenerated}
          >
            {generating
              ? "Generating..."
              : assignmentsGenerated
              ? "Assignments Generated"
              : "Generate Assignments"}
          </button>
        </div>

        {/* START DRAWING */}
        <div className="admin-card">
          <h3>🎄 Start Secret Santa Drawing</h3>

          <button
            className="start-btn"
            onClick={handleStartDrawing}
            disabled={starting || drawingStarted}
          >
            {starting
              ? "Starting..."
              : drawingStarted
              ? "Drawing Started"
              : "Start Drawing"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
