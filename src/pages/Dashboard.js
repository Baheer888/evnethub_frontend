import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";



const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
    });

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    // Redirect if not logged in
    useEffect(() => {
        if (!token) {
            window.location.href = "/login";
        }
    }, [token]);

    // Fetch events
    useEffect(() => {
        fetch("http://localhost:5000/api/events")
            .then((res) => res.json())
            .then((data) => setEvents(data));
    }, []);

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:5000/api/events", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok) {
            setEvents([...events, data]);
            setFormData({ title: "", description: "", date: "" });
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };


    const deleteEvent = async (id) => {
        const res = await fetch(`http://localhost:5000/api/events/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (res.ok) {
            setEvents(events.filter((event) => event._id !== id));
        }
    };




    return (
        <div className="dashboard">
            <div className="navbar">
                <div>
                    <h2>Campus EventHub</h2>
                    <small style={{ fontSize: "13px" }}>
                        Logged in as <strong>{user?.name}</strong> ({user?.role || "user"})
                    </small>
                </div>

                <button onClick={logout}>Logout</button>
            </div>

            <div className="profile-card">
                <h4>User Profile</h4>
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Role:</strong> {user?.role || "user"}</p>
            </div>





            <div className="content">
                <div className="event-form">
                    <h3>Add Event</h3>
                    <form onSubmit={onSubmit}>
                        <input
                            type="text"
                            name="title"
                            placeholder="Event Title"
                            value={formData.title}
                            onChange={onChange}
                            required
                        />
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={onChange}
                            required
                        />
                        <textarea
                            name="description"
                            placeholder="Event Description"
                            value={formData.description}
                            onChange={onChange}
                            required
                        ></textarea>

                        <button type="submit">Add Event</button>
                    </form>
                </div>

                <div className="event-list">
                    <h3>Upcoming Events</h3>

                    {events.length === 0 ? (
                        <p>No events available</p>
                    ) : (
                        events.map((event) => (
                            <div
                                key={event._id}
                                className={`event-card ${new Date(event.date) - new Date() <= 3 * 24 * 60 * 60 * 1000
                                    ? "upcoming"
                                    : ""
                                    }`}
                            >

                                <h4>{event.title}</h4>
                                <p>{event.description}</p>
                                <small>📅 {new Date(event.date).toDateString()}</small>
                                {new Date(event.date) - new Date() <= 3 * 24 * 60 * 60 * 1000 && (
                                    <div className="reminder">⏰ Upcoming Soon</div>
                                )}


                                <button
                                    className="delete-btn"
                                    onClick={() => deleteEvent(event._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ))

                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
