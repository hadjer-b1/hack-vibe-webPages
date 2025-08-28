import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import VideoBg from "./img/108813-681686688.mp4";
import {
  FaClipboardList,
  FaBook,
  FaKey,
  FaSatelliteDish,
  FaComments,
  FaNetworkWired,
  FaArchive,
  FaUserShield,
  FaLock,
  FaCog,
} from "react-icons/fa";
import "./MyPage.css";

function MyPage() {
  const { userId } = useParams();
  const [loading, setLoading] = useState(true);
  const [showAccessGranted, setShowAccessGranted] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAccessGranted(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timeDelay = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timeDelay);
  }, []);
  return (
    <div className="container">
      <video autoPlay loop muted  id="video-background">
        <source src= {VideoBg} type="video/mp4" />
      </video>
    <div className="mypage">
      {loading ? (
        <div className="loading">
          <p>Initializing encrypted node...</p>
          <p>Verifying Cadet <span>{userId}</span> ...</p>
          <p>Loading secure protocols...</p>
        </div>
      ) : (
        <div className="dashboard">
          <h1 className="dashboard-name">Dashboard</h1>
          {showAccessGranted && (
            <h1 className={`glitch-text ${!showAccessGranted ? "hide" : ""}`}>
              ACCESS GRANTED
            </h1>
          )}
          <h1>Welcome, Unit-Cadet <span>{userId}</span>. Entering secured network...</h1>
          <p className="status">Secure Connection Established </p>
          <div className="modules">
            <div className="module-card">
              <FaClipboardList className="module-icon" />
              <h2>Mission Logs</h2>
              <p>
                Access your previous tasks, log entries, and mission summaries.
              </p>
            </div>
            <div className="module-card">
              <FaBook className="module-icon" />
              <h2>Training Modules</h2>
              <p>
                Review training materials, tutorials, and skill assessments.
              </p>
            </div>
            <div className="module-card">
              <FaKey className="module-icon" />
              <h2>System Access</h2>
              <p>
                Request elevated access. Manage permissions and encryption keys.
              </p>
            </div>
            <div className="module-card">
              <FaSatelliteDish className="module-icon" />
              <h2> Intel Hub</h2>
              <p>
                View real-time updates, threat intelligence, and mission
                briefings.
              </p>
            </div>
            <div className="module-card">
              <FaComments className="module-icon" />
              <h2>Communication Center</h2>
              <p>
                Secure messaging with other cadets, command, and support teams.
              </p>
            </div>

            <div className="module-card">
              <FaNetworkWired className="module-icon" />
              <h2>Network Radar</h2>
              <p>
                Visualize connected cadets, threat levels, and intel streams.
              </p>
            </div>
            <div className="module-card">
              <FaArchive className="module-icon" />
              <h2>Resource Library</h2>
              <p>
                Access manuals, guides, and encrypted files for mission support.
              </p>
            </div>
            <div className="module-card">
              <FaUserShield className="module-icon" />
              <h2>Profile Management</h2>
              <p>
                Update your profile, manage security settings, and view activity
                logs.
              </p>
            </div>
            <div className="module-card">
              <FaLock className="module-icon" />
              <h2>Security Protocols</h2>
              <p>
                Review and update your security protocols, encryption methods,
                and access controls.
              </p>
            </div>
            <div className="module-card">
              <FaCog className="module-icon" />
              <h2> Settings</h2>
              <p>
                Adjust your profile, security settings, and notification
                preferences.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
export default MyPage;
