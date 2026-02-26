import React, { useEffect, useState } from "react";
import "./Challenge.css";

function Challenge() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dev-fusion-backend.vercel.app/api/challengeapi?action=getall")
      .then((res) => res.json())
      .then((data) => {
        if (data.challenges) {
          setChallenges(data.challenges);
        } else {
          setChallenges([]);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching challenges:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="challenge-container">
      <h1 className="challenge-title">Hackathon Problem Statements</h1>

      {loading ? (
        <p>Loading challenges...</p>
      ) : challenges.length === 0 ? (
        <p>No challenges available</p>
      ) : (
        <div className="challenge-grid">
          {challenges.map((item) => (
            <div
              key={item.id}
              className="challenge-card"
              style={{ borderTop: `6px solid ${item.color}` }}
            >
              <div className="card-top">
                <span className="id-badge">ID: {item.id}</span>
                <span className="category-badge">
                  {item.category}
                </span>
              </div>

              <h3 className="card-title">{item.title}</h3>

              <p className="card-description">
                {item.description}
              </p>

              <div className="card-footer">
                by {item.author}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Challenge;
