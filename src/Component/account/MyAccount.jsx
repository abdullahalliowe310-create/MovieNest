
import React, { useState } from 'react';

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaTicketAlt,
  FaFilm,
  FaClock,
  FaMapMarkerAlt,
  FaEdit,
  FaCog,
  FaLock,
  FaSignOutAlt,
  FaCamera,
  FaCheckCircle
} from 'react-icons/fa';

function MyAccount() {
  const [activeTab, setActiveTab] = useState('Profile');
  const [editing, setEditing] = useState(false);

  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'johndoe@gmail.com',
    phone: '+234 800 123 4567'
  });

  const [bookings] = useState([
    {
      id: 1,
      movie: 'Avengers: Endgame',
      cinema: 'MovieNest Cinemas',
      date: '30 November 2026',
      time: '04:30 PM',
      seats: 'A4, A5',
      status: 'Confirmed',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'
    },
    {
      id: 2,
      movie: 'The Dark Knight',
      cinema: 'MovieNest Cinemas',
      date: '25 November 2026',
      time: '07:00 PM',
      seats: 'B2, B3',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500'
    }
  ]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
  };

  return (
    <div className="account-page">

      {/* Page Heading */}
      <section className="account-heading">
        <span>MY ACCOUNT</span>
        
        <p>Manage your profile, bookings and account preferences.</p>
      </section>

      {/* Account Layout */}
      <section className="account-container">

        {/* Sidebar */}
        <aside className="account-sidebar">

          <div className="account-profile">
            <div className="account-avatar">
              <FaUser />
              <button className="avatar-camera">
                <FaCamera />
              </button>
            </div>

            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="member-badge">
              <FaCheckCircle /> MovieNest Member
            </span>
          </div>

          <div className="account-menu">

            <button
              className={activeTab === 'Profile' ? 'active' : ''}
              onClick={() => setActiveTab('Profile')}
            >
              <FaUser /> My Profile
            </button>

            <button
              className={activeTab === 'Bookings' ? 'active' : ''}
              onClick={() => setActiveTab('Bookings')}
            >
              <FaTicketAlt /> My Bookings
            </button>

            <button
              className={activeTab === 'Settings' ? 'active' : ''}
              onClick={() => setActiveTab('Settings')}
            >
              <FaCog /> Account Settings
            </button>

            <button
              className="logout-btn"
              onClick={() => alert('Logout functionality will be connected later.')}
            >
              <FaSignOutAlt /> Log Out
            </button>

          </div>

        </aside>

        {/* Main Content */}
        <div className="account-content">

          {activeTab === 'Profile' && (
            <div className="account-details">

              <div className="account-content-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>View and manage your personal details.</p>
                </div>

                <button
                  className="edit-profile-btn"
                  onClick={() => setEditing(!editing)}
                >
                  <FaEdit />
                  {editing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              <form onSubmit={handleSave}>

                <div className="account-form-grid">

                  <div className="account-form-group">
                    <label>Full Name</label>
                    <div className="account-input">
                      <FaUser />
                      <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                    </div>
                  </div>

                  <div className="account-form-group">
                    <label>Email Address</label>
                    <div className="account-input">
                      <FaEnvelope />
                      <input
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                    </div>
                  </div>

                  <div className="account-form-group">
                    <label>Phone Number</label>
                    <div className="account-input">
                      <FaPhone />
                      <input
                        type="tel"
                        name="phone"
                        value={user.phone}
                        onChange={handleChange}
                        disabled={!editing}
                      />
                    </div>
                  </div>

                  <div className="account-form-group">
                    <label>Membership</label>
                    <div className="account-input">
                      <FaFilm />
                      <input
                        type="text"
                        value="MovieNest Member"
                        disabled
                      />
                    </div>
                  </div>

                </div>

                {editing && (
                  <button type="submit" className="save-profile-btn">
                    Save Changes
                  </button>
                )}

              </form>

              <div className="account-stats">

                <div className="account-stat-card">
                  <FaTicketAlt />
                  <h3>{bookings.length}</h3>
                  <p>Total Bookings</p>
                </div>

                <div className="account-stat-card">
                  <FaFilm />
                  <h3>2</h3>
                  <p>Movies Watched</p>
                </div>

                <div className="account-stat-card">
                  <FaCalendarAlt />
                  <h3>2026</h3>
                  <p>Member Since</p>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'Bookings' && (
            <div className="account-bookings">

              <div className="account-content-heading">
                <div>
                  <h2>My Bookings</h2>
                  <p>View your movie ticket reservations.</p>
                </div>
              </div>

              {bookings.map((booking) => (
                <div className="booking-card" key={booking.id}>

                  <img src={booking.image} alt={booking.movie} />

                  <div className="booking-info">
                    <h3>{booking.movie}</h3>

                    <p>
                      <FaMapMarkerAlt /> {booking.cinema}
                    </p>

                    <p>
                      <FaCalendarAlt /> {booking.date}
                    </p>

                    <p>
                      <FaClock /> {booking.time}
                    </p>

                    <p>
                      <FaTicketAlt /> Seats: {booking.seats}
                    </p>
                  </div>

                  <span className={`booking-status ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>

                </div>
              ))}

            </div>
          )}

          {activeTab === 'Settings' && (
            <div className="account-settings">

              <div className="account-content-heading">
                <div>
                  <h2>Account Settings</h2>
                  <p>Manage your account preferences and security.</p>
                </div>
              </div>

              <div className="settings-card">
                <FaLock />
                <div>
                  <h3>Password & Security</h3>
                  <p>Manage your password and account security.</p>
                </div>
                <button onClick={() => alert('Password settings will be added later.')}>
                  Manage
                </button>
              </div>

              <div className="settings-card">
                <FaEnvelope />
                <div>
                  <h3>Email Preferences</h3>
                  <p>Manage how you receive MovieNest updates.</p>
                </div>
                <button onClick={() => alert('Email preferences will be added later.')}>
                  Manage
                </button>
              </div>

              <div className="settings-card">
                <FaUser />
                <div>
                  <h3>Personal Details</h3>
                  <p>Update your name, email and phone number.</p>
                </div>
                <button onClick={() => setActiveTab('Profile')}>
                  Manage
                </button>
              </div>

            </div>
          )}

        </div>

      </section>

    </div>
  );
}

export default MyAccount;
