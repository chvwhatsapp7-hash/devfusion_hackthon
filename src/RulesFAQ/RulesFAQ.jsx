import React from "react";
import "./Rules.css";

const rulesData = [
  {
    sectionTitle: "Eligibility & Team Structure",
    icon: "👥",
    items: [
      {
        title: "Team Size Limit",
        official:
          "Teams must consist of a minimum of 3 members and a maximum of 5 members. The roster cannot change after the Kick-off Meeting.",
        clarity:
          "You can't enter alone, and your team can't be bigger than five people. Once the competition officially starts, your team members are locked in. Choose your teammates wisely!"
      },
      {
        title: "Participant Status",
        official:
          "All participants must be current employees or verified interns. External consultants are not eligible to compete.",
        clarity:
          "This is an internal competition. Only people currently working for the company (including official interns) can join."
      },
      {
        title: "Mentor Role",
        official:
          "The assigned Company Mentor is for guidance only and cannot contribute code or be listed as a team member.",
        clarity:
          "Your mentor is there to give advice and help you stay on track. They are not allowed to write code."
      }
    ]
  },
  {
    sectionTitle: "Project & Code Submission",
    icon: "💾",
    items: [
      {
        title: "Novelty Requirement",
        official:
          "Projects must be developed entirely during the official competition period. Pre-existing code bases are strictly prohibited.",
        clarity:
          "You must start from scratch. Everything must be new work created specifically for this hackathon."
      },
      {
        title: "Source Code Ownership",
        official:
          "All code developed during the competition becomes the exclusive property of the company upon submission.",
        clarity:
          "The company owns the code your team creates. Even if you don't win, the company can use or develop your idea further."
      },
      {
        title: "Final Deliverables",
        official:
          "Teams must turn in: 1) A fully accessible GitHub repository, 2) The final demo video, and 3) Brief documentation.",
        clarity:
          "Submit your complete code, a demo video, and a simple document explaining how to run the project."
      },
      {
        title: "API Usage",
        official:
          "Only company-approved APIs and datasets may be used. Unauthorized data sources will result in immediate disqualification.",
        clarity:
          "Use only the data and tools the company gives you. Do not use unauthorized external data sources."
      }
    ]
  },
  {
    sectionTitle: "Judging & Disqualification",
    icon: "⚖️",
    items: [
      {
        title: "Criteria",
        official:
          "Projects will be judged on Impact (40%), Technical Implementation (30%), and Presentation/Usability (30%).",
        clarity:
          "Impact is the most important factor (40%). Technical quality and presentation make up the remaining 60%."
      },
      {
        title: "Disqualification",
        official:
          "Any attempts at plagiarism, code sharing, or violation of the Code of Conduct will result in immediate disqualification.",
        clarity:
          "If you cheat, share code, or break company rules, your team will be removed immediately."
      },
      {
        title: "Tie-breaker",
        official:
          "In the event of a tie in final scores, the Project Impact score will serve as the tie-breaker.",
        clarity:
          "If two teams have the same score, the team with higher Impact wins."
      }
    ]
  }
];

const Rules = () => {
  return (
    <div className="rules-page">

      <h1 className="rules-title">
        Official Guidelines: <span>Rules Demystified</span> 💡
      </h1>

      {rulesData.map((section, index) => (
        <div className="rules-section" key={index}>

          <div className="section-header">
            <span className="section-icon">{section.icon}</span>
            <h2>{section.sectionTitle}</h2>
          </div>

          {section.items.map((item, i) => (
            <div className="rule-item" key={i}>

              <div className="rule-title">
                <span className="check">✔</span>
                <h3>{item.title}</h3>
              </div>

              <p className="official">
                <strong>Official Rule:</strong> {item.official}
              </p>

              <div className="clarity-box">
                <strong>Clarity for Participants:</strong>
                <p>{item.clarity}</p>
              </div>

            </div>
          ))}

        </div>
      ))}

      <div className="disqualification-warning">
        <h3>Disqualification Warning:</h3>
        <p>
          Failure to comply with rules related to Novelty, Code Sharing,
          or API Usage may lead to immediate disqualification and forfeiture of any prize.
        </p>
      </div>

    </div>
  );
};

export default Rules;
