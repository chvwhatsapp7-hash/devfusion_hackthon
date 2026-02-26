import React from "react";
import "./Timeline.css";

const Timeline = () => {

  /* ================= PHASE WEIGHTS ================= */

  const phaseWeights = [
    {
      name: "Problem Submission & Registration",
      percent: "15%",
      dotClass: "blue",
      badgeClass: "blue-bg"
    },
    {
      name: "Team Selection & Kick-off",
      percent: "10%",
      dotClass: "green",
      badgeClass: "green-bg"
    },
    {
      name: "Project Development & Mentorship",
      percent: "60%",
      dotClass: "purple",
      badgeClass: "purple-bg"
    },
    {
      name: "Hackathon Review & Integration",
      percent: "15%",
      dotClass: "dark",
      badgeClass: "dark-bg"
    }
  ];


  /* ================= DETAILED PHASES ================= */

  const phases = [
    {
      title: "Phase 1: Submission & Registration",
      icon: "📄",
      sub: "Initiation Phase",
      goal:
        "To curate impactful business problems and match them with interested, qualified teams.",
      activities: [
        "Company departments submit problem statements.",
        "Registration window opens for teams.",
        "Preliminary validation of entries."
      ],
      output:
        "Approved problem statements and provisionally registered teams."
    },
    {
      title: "Phase 2: Selection & Kick-off",
      icon: "✅",
      sub: "Alignment Phase",
      goal:
        "To finalize selected teams and align them with assigned mentors.",
      activities: [
        "Committee reviews applications.",
        "Final team confirmation.",
        "Mandatory kick-off meeting."
      ],
      output:
        "Finalized team list and mentor assignments."
    },
    {
      title: "Phase 3: Development & Mentorship",
      icon: "💻",
      sub: "Execution Phase",
      goal:
        "To build a fully functional prototype addressing the selected problem.",
      activities: [
        "Remote development sprint.",
        "Bi-weekly mentor check-ins.",
        "Mid-phase evaluation review."
      ],
      output:
        "Completed project prototype ready for evaluation."
    },
    {
      title: "Phase 4: Review & Integration",
      icon: "🏆",
      sub: "Showcase Phase",
      goal:
        "To evaluate projects and integrate promising solutions into roadmap planning.",
      activities: [
        "Internal QA review.",
        "Hackathon final presentations.",
        "Winner announcement & roadmap inclusion."
      ],
      output:
        "Selected winners and documented integration strategy."
    }
  ];


  /* ================= VISUAL PROGRESSION TIMELINE ================= */

  const visualTimeline = [
    {
      title: "Problem Submission & Registration",
      description:
        "Companies submit problem statements and teams register.",
      icon: "📝",
      number: "01",
      color: "blue"
    },
    {
      title: "Team Selection & Kick-off",
      description:
        "Final teams are selected and mentors are assigned.",
      icon: "✅",
      number: "02",
      color: "green"
    },
    {
      title: "Project Development & Mentorship",
      description:
        "Teams build the prototype with mentor guidance.",
      icon: "💻",
      number: "03",
      color: "purple"
    },
    {
      title: "Hackathon Review & Integration",
      description:
        "Final evaluation, winner announcement and integration.",
      icon: "🏆",
      number: "04",
      color: "dark"
    }
  ];


  return (
    <div className="timeline-page">

      {/* MAIN TITLE */}
      <h1 className="timeline-main-title">
        Hackathon Competition Lifecycle
      </h1>


      {/* ================= PHASE WEIGHT CARD ================= */}
      <div className="timeline-card">

        <h2 className="timeline-card-title">
          Phase Duration Overview (Estimated Weight) 📊
        </h2>

        <div className="timeline-content">

          {/* PIE CHART */}
          <div className="timeline-chart">
            <div className="pie-chart"></div>
          </div>

          {/* PHASE LIST (ARRAY BASED) */}
          <div className="timeline-details">
            <h3 className="phase-heading">Phase Weights:</h3>

            {phaseWeights.map((phase, index) => (
              <div key={index} className="phase-item">
                <div className="phase-left">
                  <span className={`dot ${phase.dotClass}`}></span>
                  <span>{phase.name}</span>
                </div>
                <span className={`badge ${phase.badgeClass}`}>
                  {phase.percent}
                </span>
              </div>
            ))}

          </div>

        </div>
      </div>


      {/* ================= DETAILED PHASE SECTION ================= */}
      <div className="detailed-section">

        <h2 className="detailed-title">
          Detailed Competition Phases Overview 💡
        </h2>

        <div className="phase-grid">
          {phases.map((phase, index) => (
            <div key={index} className="phase-card">

              <h3>
                {phase.icon} {phase.title}
              </h3>

              <p className="phase-sub">{phase.sub}</p>

              <h4>🎯 Goal:</h4>
              <p>{phase.goal}</p>

              <h4>⚙ Key Activities:</h4>
              <ul>
                {phase.activities.map((activity, i) => (
                  <li key={i}>{activity}</li>
                ))}
              </ul>

              <h4>📦 Output:</h4>
              <p>{phase.output}</p>

            </div>
          ))}
        </div>

      </div>


      {/* ================= VISUAL TIMELINE SECTION ================= */}

      <div className="visual-timeline-wrapper">

        <h2 className="visual-title">
          Visual Progression Timeline ➡️
        </h2>

        <div className="visual-timeline-container">

          <div className="vertical-line"></div>

          {visualTimeline.map((item, index) => (
            <div
              key={index}
              className={`visual-item ${index % 2 === 0 ? "left" : "right"}`}
            >

              <div className="visual-card">
  <h3>{item.title}</h3>
  <p>{item.description}</p>

  <div className={`visual-icon ${item.color}`}>
    {item.icon}
  </div>
</div>



              <div className={`visual-number ${item.color}`}>
                {item.number}
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Timeline;
