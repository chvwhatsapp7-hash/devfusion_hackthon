import { useState } from "react";
import "./Challengeform.css";

function ChallengeForm() {
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    author: "",
    color: "blue"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://dev-fusion-backend.vercel.app/api/challengeapi?action=add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Challenge Added Successfully!");
        setFormData({
          category: "",
          title: "",
          description: "",
          author: "",
          color: "blue"
        });
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Submit Error:", error);
      setMessage("Server Error");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Challenge</h2>

      <form className="challenge-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Card Color</label>
          <select
            name="color"
            value={formData.color}
            onChange={handleChange}
          >
            <option value="pink">Pink</option>
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="red">Red</option>
            <option value="orange">Orange</option>
            <option value="teal">Teal</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Add Challenge
        </button>

        {message && <p className="form-message">{message}</p>}

      </form>
    </div>
  );
}

export default ChallengeForm;
