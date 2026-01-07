import React, { useEffect, useState } from "react";
import API from "../services/api";
//const res = await API.get("/api/events");

const Dashboard = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [events, setEvents] = useState([]);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [followingIds, setFollowingIds] = useState(user.following || []);

  // Load profile
  useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await API.get(`/veteran/${user._id}`);
      setProfile(res.data);
    } catch(err) {
      console.error(err);
    }
  };
  fetchProfile();
}, [user._id]);
 
// Fetch Profile OLD
//   useEffect(() => {
//     const fetchProfile = async () => {
//       const res = await API.get(`/veteran/${user._id}`);
//       setProfile(res.data);
//     };
//     fetchProfile();
//   }, [user._id]);

  // LOAD events
  useEffect(() => {
  const fetchEvents = async () => {
    try {
      const res = await API.get("/events"); // <- should match backend route
      setEvents(res.data); // <- sets events state
    } catch(err) {
      console.error(err);
    }
  };
  fetchEvents();
}, []);


  // Load events OLD
//   useEffect(() => {
//     const fetchEvents = async () => {
//       const res = await API.get("/events");
//       setEvents(res.data);
//     };
//     fetchEvents();
//   }, []);

  // Load posts
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await API.get("/posts");
      setPosts(res.data);
    };
    fetchPosts();
  }, []);

  // Load all users for follow system
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await API.get("/veteran/all"); // We'll create this API
      setAllUsers(res.data.filter(u => u._id !== user._id));
    };
    fetchUsers();
  }, [user._id]);

  // Update profile
  const handleProfileUpdate = async () => {
    const updated = await API.put(`/veteran/${user._id}`, profile);
    alert(updated.data.message);
  };

  // Create post
  const handleCreatePost = async () => {
    const res = await API.post("/posts", { text: newPost, userId: user._id });
    setPosts([res.data.post, ...posts]);
    setNewPost("");
  };

  // Mark interested
  const handleInterested = async (eventId) => {
    const res = await API.post("/events/interested", {
      eventId,
      veteranId: user._id
    });
    alert(res.data.message);
  };

  // LOGOUT
   const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  // Follow user
  const handleFollow = async (followId) => {
    const res = await API.post("/follow", {
      followerId: user._id,
      followingId: followId
    });
    alert(res.data.message);
    setFollowingIds([...followingIds, followId]);
  };

  if (!profile) return <p>Loading...</p>;

return (
  <div className="container-fluid py-4" style={{ backgroundColor: "#F8FAFC", minHeight: "100vh" }}>

    {/* TOP HEADER */}
<div
  className="d-flex justify-content-between align-items-center p-4 mb-4"
  style={{
    borderRadius: "16px",
    background: "linear-gradient(135deg, #1E3A8A 0%, #2F6F4E 100%)",
    color: "#fff",
    boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* Decorative Circles */}
  <div
    style={{
      position: "absolute",
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      top: "-40px",
      left: "-40px",
    }}
  ></div>
  <div
    style={{
      position: "absolute",
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.08)",
      bottom: "-20px",
      right: "-20px",
    }}
  ></div>

  {/* Header Text */}
  <div className="position-relative">
    <h2 className="fw-bold mb-1" style={{ fontSize: "1.9rem" }}>
      🎖 Veteran Dashboard
    </h2>
    <p className="mb-0" style={{ opacity: 0.85, fontSize: "0.95rem" }}>
      Connect, grow, and engage with the veteran community
    </p>
  </div>

  {/* Logout Button */}
  <button
    className="btn btn-outline-light fw-bold px-4 py-2"
    style={{
      borderRadius: "50px",
      transition: "all 0.3s ease",
    }}
    onClick={handleLogout}
    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
  >
    Logout
  </button>
</div>


    <div className="row g-4">

      {/* LEFT PANEL */}
      <div className="col-lg-4">

        {/* PROFILE CARD */}
<div
  className="card border-0 h-100 position-relative"
  style={{
    borderRadius: "16px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
    overflow: "hidden",
    backgroundColor: "#fff",
  }}
>
  {/* Decorative gradient header */}
  <div
    className="card-header border-0 text-white d-flex align-items-center justify-content-between"
    style={{
      background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
      borderRadius: "16px 16px 0 0",
      position: "relative",
      height: "70px",
      padding: "0 1.5rem",
    }}
  >
    <h5 className="mb-0 fw-bold">👤 Profile Overview</h5>
    {/* Accent circle */}
    <span
      style={{
        width: "40px",
        height: "40px",
        backgroundColor: "rgba(255,255,255,0.3)",
        borderRadius: "50%",
        position: "absolute",
        top: "15px",
        right: "15px",
      }}
    ></span>
  </div>

  <div className="card-body px-4 pt-4">
    {/* Input fields with modern styling */}
    <div className="mb-3">
      <label className="form-label text-muted small">Full Name</label>
      <input
        className="form-control rounded-pill border-1 shadow-sm"
        value={profile.name}
        onChange={e => setProfile({ ...profile, name: e.target.value })}
        style={{ padding: "0.65rem 1rem" }}
      />
    </div>

    <div className="mb-3">
      <label className="form-label text-muted small">Profession</label>
      <input
        className="form-control rounded-pill border-1 shadow-sm"
        value={profile.profession}
        onChange={e => setProfile({ ...profile, profession: e.target.value })}
        style={{ padding: "0.65rem 1rem" }}
      />
    </div>

    <div className="mb-3">
      <label className="form-label text-muted small">Hobbies</label>
      <input
        className="form-control rounded-pill border-1 shadow-sm"
        value={profile.hobbies.join(",")}
        onChange={e =>
          setProfile({ ...profile, hobbies: e.target.value.split(",") })
        }
        style={{ padding: "0.65rem 1rem" }}
      />
    </div>

    <div className="mb-4">
      <label className="form-label text-muted small">City</label>
      <input
        className="form-control rounded-pill border-1 shadow-sm"
        value={profile.city}
        onChange={e => setProfile({ ...profile, city: e.target.value })}
        style={{ padding: "0.65rem 1rem" }}
      />
    </div>

    {/* Save button with hover animation */}
    <button
      className="btn w-100 text-white fw-bold"
      style={{
        background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
        borderRadius: "50px",
        padding: "0.65rem 0",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      onClick={handleProfileUpdate}
    >
      Save Profile Changes
    </button>
  </div>
</div>


      </div>

      {/* RIGHT PANEL */}
      <div className="col-lg-8">

        {/* EVENTS */}
<div
  className="card mb-4 border-0 position-relative"
  style={{
    borderRadius: "16px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.1)",
    overflow: "hidden",
  }}
>
  {/* Header */}
  <div
    className="card-header d-flex justify-content-between align-items-center"
    style={{
      background: "linear-gradient(135deg, #2F6F4E, #4ADE80)",
      color: "#fff",
      borderRadius: "16px 16px 0 0",
      position: "relative",
      padding: "1rem 1.5rem",
    }}
  >
    <h5 className="mb-0 fw-bold">📅 Veteran Events</h5>
    <span
      className="badge fw-bold"
      style={{
        backgroundColor: "rgba(255,255,255,0.3)",
        color: "#fff",
        padding: "0.5rem 0.9rem",
        borderRadius: "50px",
      }}
    >
      Community
    </span>
    {/* Decorative circle */}
    <span
      style={{
        position: "absolute",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "rgba(255,255,255,0.05)",
        top: "-10px",
        right: "-10px",
      }}
    ></span>
  </div>

  {/* Event List */}
  <ul className="list-group list-group-flush">
    {events.map(ev => (
      <li
        key={ev._id}
        className="list-group-item d-flex justify-content-between align-items-center py-3 mb-2 rounded shadow-sm"
        style={{ backgroundColor: "#f9f9f9" }}
      >
        <div>
          <h6 className="mb-1 fw-semibold">{ev.title}</h6>
          <span
            className="badge fw-bold"
            style={{
              backgroundColor: "#D4AF37",
              color: "#000",
              fontSize: "0.85rem",
              padding: "0.3rem 0.6rem",
              borderRadius: "12px",
            }}
          >
            ⭐ {ev.stars}
          </span>
        </div>
        <button
          className="btn btn-sm text-white fw-bold"
          style={{
            background: "linear-gradient(135deg, #2F6F4E, #4ADE80)",
            borderRadius: "50px",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          onClick={() => handleInterested(ev._id)}
        >
          Interested
        </button>
      </li>
    ))}
  </ul>
</div>


        {/* POSTS */}
<div
  className="card mb-4 border-0 position-relative"
  style={{
    borderRadius: "16px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.1)",
    overflow: "hidden",
    backgroundColor: "#fff",
  }}
>
  {/* Header */}
  <div
    className="card-header text-white fw-bold"
    style={{
      background: "linear-gradient(135deg, #111827, #4B5563)",
      borderRadius: "16px 16px 0 0",
      padding: "1rem 1.5rem",
      fontSize: "1.05rem",
    }}
  >
    📝 Community Feed
  </div>

  <div className="card-body px-4 pt-4">
    {/* New Post Input */}
    <textarea
      className="form-control mb-3 shadow-sm"
      rows="3"
      placeholder="Share experiences, thoughts, or updates..."
      value={newPost}
      onChange={e => setNewPost(e.target.value)}
      style={{
        borderRadius: "12px",
        padding: "0.8rem 1rem",
        resize: "none",
        border: "1px solid #e2e8f0",
      }}
    />

    <button
      className="btn w-100 fw-bold text-white mb-4"
      style={{
        background: "linear-gradient(135deg, #111827, #374151)",
        borderRadius: "50px",
        padding: "0.6rem 0",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      onClick={handleCreatePost}
    >
      Publish Post
    </button>

    {/* Posts List */}
    <ul className="list-group list-group-flush">
      {posts.map(p => (
        <li
          key={p._id}
          className="list-group-item mb-3 shadow-sm rounded"
          style={{ backgroundColor: "#f9f9f9" }}
        >
          <div className="d-flex justify-content-between align-items-start">
            <strong className="fw-semibold">{p.userId.name}</strong>
          </div>
          <p className="text-muted mb-0 mt-1">{p.text}</p>
        </li>
      ))}
    </ul>
  </div>
</div>


        {/* FOLLOW */}
<div
  className="card mb-4 border-0 position-relative"
  style={{
    borderRadius: "16px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.1)",
    overflow: "hidden",
    backgroundColor: "#fff",
  }}
>
  {/* Header */}
  <div
    className="card-header fw-bold text-white"
    style={{
      background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
      borderRadius: "16px 16px 0 0",
      padding: "1rem 1.5rem",
      fontSize: "1.05rem",
    }}
  >
    🤝 Connect with Veterans
  </div>

  <ul className="list-group list-group-flush">
    {allUsers.map(u => (
      <li
        key={u._id}
        className="list-group-item d-flex justify-content-between align-items-center mb-2 shadow-sm rounded"
        style={{ backgroundColor: "#f9f9f9", padding: "0.8rem 1rem" }}
      >
        <span className="fw-semibold">{u.name}</span>
        {!followingIds.includes(u._id) && (
          <button
            className="btn btn-sm text-white fw-bold"
            style={{
              background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
              borderRadius: "50px",
              padding: "0.4rem 0.9rem",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            onClick={() => handleFollow(u._id)}
          >
            Follow
          </button>
        )}
      </li>
    ))}
  </ul>
</div>


      </div>
    </div>
  </div>
);


};

export default Dashboard;
