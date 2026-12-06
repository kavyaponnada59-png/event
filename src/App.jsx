
import { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

const events = [
  {
    id: "1",
    name: "Technical Fest",
    icon: "💻",
    date: "15 October 2026",
    },
  {
    id: "2",
    name: "Cultural Fest",
    icon: "🎭",
    date: "18 October 2026",
    },
  {
    id: "3",
    name: "Coding Competition",
    icon: "👩‍💻",
    date: "20 October 2026",
    },
  {
    id: "4",
    name: "Sports Day",
    icon: "🏆",
    date: "25 October 2026",
   },
  {
    id: "5",
    name: "Workshop",
    icon: "📚",
    date: "28 October 2026",
   }
];

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">🎓 My College</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/details">Registrations</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <span className="tag">COLLEGE EVENT MANAGEMENT</span>
        <h1>Welcome to <span>My College</span></h1>
        
        <Link to="/events" className="btn">
          Explore Events →
        </Link>
      </div>
      <div className="hero-icon">🎓</div>
    </div>
  );
}

function Events() {
  return (
    <div className="page">
      <h1>Upcoming Events</h1>
      <p className="subtitle">
        Choose an event and register to participate.
      </p>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            <div className="event-icon">{event.icon}</div>
            <h2>{event.name}</h2>
            <p>{event.description}</p>
            <p className="event-date">📅 {event.date}</p>
            <Link
              to={`/register/${event.id}`}
              className="btn small-btn"
            >
              Register Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function Registration() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((item) => item.id === id);

  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    branch: "",
    year: "",
    email: "",
    phone: ""
  });

  if (!event) {
    return (
      <div className="page">
        <h1>Event not found</h1>
        <Link to="/events" className="btn">Back to Events</Link>
      </div>
    );
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const registration = {
      ...form,
      eventName: event.name,
      registrationId: Date.now().toString(),
      registeredAt: new Date().toLocaleString()
    };

    const existing = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    localStorage.setItem(
      "registrations",
      JSON.stringify([...existing, registration])
    );

    navigate(`/details/${registration.registrationId}`);
  }

  return (
    <div className="page">
      <div className="form-card">
        <Link to="/events" className="back-link">
          ← Back to Events
        </Link>
        <h1>Event Registration</h1>
        <p className="subtitle">
          You are registering for <strong>{event.name}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Roll Number</label>
          <input
            name="rollNumber"
            value={form.rollNumber}
            onChange={handleChange}
            placeholder="Enter your roll number"
            required
          />

          <label>Branch</label>
          <select
            name="branch"
            value={form.branch}
            onChange={handleChange}
            required
          >
            <option value="">Select your branch</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
            <option value="Other">Other</option>
          </select>

          <label>Year of Study</label>
          <select
            name="year"
            value={form.year}
            onChange={handleChange}
            required
          >
            <option value="">Select year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter 10-digit phone number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <button type="submit" className="btn submit-btn">
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}

function Details() {
  const { registrationId } = useParams();

  const registrations = JSON.parse(
    localStorage.getItem("registrations") || "[]"
  );

  const selected = registrationId
    ? registrations.find(
        (item) => item.registrationId === registrationId
      )
    : null;

  if (registrationId && !selected) {
    return (
      <div className="page">
        <h1>Registration not found</h1>
        <Link to="/events" className="btn">Explore Events</Link>
      </div>
    );
  }

  const list = selected ? [selected] : [...registrations].reverse();

  return (
    <div className="page">
      <h1>
        {selected ? "Registration Successful!" : "Registration Details"}
      </h1>
      <p className="subtitle">
        {selected
          ? "Your event registration has been saved."
          : "View the details of registered students on this browser."}
      </p>

      {list.length === 0 ? (
        <div className="empty-state">
          <div className="event-icon">📋</div>
          <h2>No registrations yet</h2>
          <p>Choose an event and complete the registration form.</p>
          <Link to="/events" className="btn">Explore Events</Link>
        </div>
      ) : (
        <div className="details-grid">
          {list.map((item) => (
            <div className="details-card" key={item.registrationId}>
              <div className="success-icon">✓</div>
              <h2>{item.eventName}</h2>
              <p><strong>Registration ID:</strong> {item.registrationId}</p>
              <p><strong>Student Name:</strong> {item.name}</p>
              <p><strong>Roll Number:</strong> {item.rollNumber}</p>
              <p><strong>Branch:</strong> {item.branch}</p>
              <p><strong>Year:</strong> {item.year}</p>
              <p><strong>Email:</strong> {item.email}</p>
              <p><strong>Phone:</strong> {item.phone}</p>
              <p><strong>Registered At:</strong> {item.registeredAt}</p>
            </div>
          ))}
        </div>
      )}

      <div className="center">
        <Link to="/events" className="btn">Register for Another Event</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/register/:id" element={<Registration />} />
        <Route path="/details" element={<Details />} />
        <Route path="/details/:registrationId" element={<Details />} />
        <Route
          path="*"
          element={
            <div className="page">
              <h1>Page not found</h1>
              <Link to="/" className="btn">Go Home</Link>
            </div>
          }
        />
      </Routes>
      <footer>© 2026 My College | Event Management System</footer>
    </>
  );
}