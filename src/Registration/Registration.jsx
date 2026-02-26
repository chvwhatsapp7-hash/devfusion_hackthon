import React, { useState } from "react";
import "./Registration.css";

const Registration = () => {
  const [formData, setFormData] = useState({
    teamName: "",
    track: "",
    problemStatement: "",
    leaderName: "",
    leaderEmail: "",
    college: "",
    city: "",
    phone: "",
    password: "",
    member2Name: "",
    member2Email: "",
    member2Phone: "",
    member3Name: "",
    member3Email: "",
    member3Phone: "",
    member4Name: "",
    member4Email: "",
    member4Phone: "",
    member5Name: "",
    member5Email: "",
    member5Phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      // ✅ Use your hosted backend URL directly
      const response = await fetch(
        "https://dev-fusion-backend.vercel.app/api/registerapi?action=register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful ✅");

        // Reset form
        setFormData({
          teamName: "",
          track: "",
          problemStatement: "",
          leaderName: "",
          leaderEmail: "",
          college: "",
          city: "",
          phone: "",
          password: "",
          member2Name: "",
          member2Email: "",
          member2Phone: "",
          member3Name: "",
          member3Email: "",
          member3Phone: "",
          member4Name: "",
          member4Email: "",
          member4Phone: "",
          member5Name: "",
          member5Email: "",
          member5Phone: ""
        });
      } else {
        alert(data.message || "Registration failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="registration-page">
      <h1 className="page-title">Hackathon Team Registration</h1>
      <p className="page-subtitle">
        Secure your spot! Team size must be between <b>2</b> and <b>5</b> members.
      </p>

      <div className="form-container">
        <h2 className="section-title">1. Team & Project Details</h2>

        <div className="form-group">
          <label>Team Name *</label>
          <input type="text" name="teamName" value={formData.teamName} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Select Track *</label>
          <select name="track" value={formData.track} onChange={handleChange}>
            <option value="">Select a Track</option>
            <option>AI/ML & Data Science</option>
            <option>Digital Marketing</option>
            <option>Blockchain & Web 3</option>
            <option>Cloud Native & DevOps</option>
            <option>Cybersecurity</option>
            <option>IoT & Hardware Integration</option>
          </select>
        </div>

        <div className="form-group">
          <label>Select Problem Statement *</label>
          <select name="problemStatement" value={formData.problemStatement} onChange={handleChange}>
            <option value="">Choose problem</option>
            <option>ID 1: Centralized Social Media Control</option>
            <option>ID 2: Social Sphere – Unified Social Media Management Dashboard</option>
            <option>ID 3: Secure Shield – Real-Time Cyber Threat Detection System</option>
            <option>ID 4: Secure Mind – User Behaviour Analytics for Threat Prevention</option>
            <option>ID 5: Cyber Shield – Advanced Threat Detection & Monitoring System</option>
            <option>ID 6: Test Phase 1</option>
            <option>Propose Your Own Idea</option>
          </select>
        </div>

        <h2 className="section-title">2. Team Leader & Contact</h2>
        <div className="grid-2">
          <input type="text" placeholder="Leader Name" name="leaderName" value={formData.leaderName} onChange={handleChange} />
          <input type="email" placeholder="Leader Email" name="leaderEmail" value={formData.leaderEmail} onChange={handleChange} />
          <input type="text" placeholder="College" name="college" value={formData.college} onChange={handleChange} />
          <input type="text" placeholder="City" name="city" value={formData.city} onChange={handleChange} />
          <input type="text" placeholder="Phone" name="phone" value={formData.phone} onChange={handleChange} />
          <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} />
        </div>

        <h2 className="section-title">3. Team Members (Min 1, Max 4 additional)</h2>

        <div className="member-card required">
          <div className="grid-3">
            <input type="text" placeholder="Member 2 Name" name="member2Name" value={formData.member2Name} onChange={handleChange} />
            <input type="email" placeholder="Member 2 Email" name="member2Email" value={formData.member2Email} onChange={handleChange} />
            <input type="text" placeholder="Member 2 Phone" name="member2Phone" value={formData.member2Phone} onChange={handleChange} />
          </div>
        </div>

        <div className="member-card">
          <div className="grid-3">
            <input type="text" placeholder="Member 3 Name" name="member3Name" value={formData.member3Name} onChange={handleChange} />
            <input type="email" placeholder="Member 3 Email" name="member3Email" value={formData.member3Email} onChange={handleChange} />
            <input type="text" placeholder="Member 3 Phone" name="member3Phone" value={formData.member3Phone} onChange={handleChange} />
          </div>
        </div>

        <div className="member-card">
          <div className="grid-3">
            <input type="text" placeholder="Member 4 Name" name="member4Name" value={formData.member4Name} onChange={handleChange} />
            <input type="email" placeholder="Member 4 Email" name="member4Email" value={formData.member4Email} onChange={handleChange} />
            <input type="text" placeholder="Member 4 Phone" name="member4Phone" value={formData.member4Phone} onChange={handleChange} />
          </div>
        </div>

        <div className="member-card">
          <div className="grid-3">
            <input type="text" placeholder="Member 5 Name" name="member5Name" value={formData.member5Name} onChange={handleChange} />
            <input type="email" placeholder="Member 5 Email" name="member5Email" value={formData.member5Email} onChange={handleChange} />
            <input type="text" placeholder="Member 5 Phone" name="member5Phone" value={formData.member5Phone} onChange={handleChange} />
          </div>
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          CONFIRM REGISTRATION & START HACKING
        </button>
      </div>
    </div>
  );
};

export default Registration;
