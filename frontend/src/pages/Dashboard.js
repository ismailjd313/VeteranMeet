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
    <div className="container mt-4">
        {/* HEADER SECTION */}
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2>Veteran Dashboard</h2>

      <button
        className="btn btn-danger"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>

      {/* Profile */}
      <h4>Profile</h4>
      <input className="form-control mb-2" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
      <input className="form-control mb-2" value={profile.profession} onChange={e => setProfile({...profile, profession: e.target.value})} />
      <input className="form-control mb-2" value={profile.hobbies.join(",")} onChange={e => setProfile({...profile, hobbies: e.target.value.split(",")})} />
      <input className="form-control mb-2" value={profile.city} onChange={e => setProfile({...profile, city: e.target.value})} />
      <button className="btn btn-primary mb-3" onClick={handleProfileUpdate}>Update Profile</button>

      <hr />

      {/* Events */}
      <h4>Events</h4>
      <ul className="list-group mb-3">
        {events.map(ev => (
          <li key={ev._id} className="list-group-item d-flex justify-content-between align-items-center">
            {ev.title} ({ev.stars} ⭐)
            <button className="btn btn-sm btn-success" onClick={() => handleInterested(ev._id)}>Interested</button>
          </li>
        ))}
      </ul>

      <hr />

      {/* Posts */}
      <h4>Posts</h4>
      <div className="mb-3">
        <input className="form-control mb-2" placeholder="Write something..." value={newPost} onChange={e => setNewPost(e.target.value)} />
        <button className="btn btn-primary" onClick={handleCreatePost}>Post</button>
      </div>
      <ul className="list-group mb-3">
        {posts.map(p => (
          <li key={p._id} className="list-group-item">{p.userId.name}: {p.text}</li>
        ))}
      </ul>

      <hr />

      {/* Follow */}
      <h4>Follow Veterans</h4>
      <ul className="list-group">
        {allUsers.map(u => (
          <li key={u._id} className="list-group-item d-flex justify-content-between align-items-center">
            {u.name}
            {!followingIds.includes(u._id) && (
              <button className="btn btn-sm btn-info" onClick={() => handleFollow(u._id)}>Follow</button>
            )}
          </li>
        ))}
      </ul>

    </div>
  );
};

export default Dashboard;
