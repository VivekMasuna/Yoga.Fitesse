import './Dashboard.css'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome to Your Dashboard</h1>
          <p>Track your yoga journey and manage your wellness goals</p>
        </div>

        <div className="dashboard-content">
          {/* Quick Stats */}
          <section className="stats-section">
            <h2>Your Progress</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🧘‍♀️</div>
                <div className="stat-content">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Classes Completed</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏱️</div>
                <div className="stat-content">
                  <span className="stat-number">24</span>
                  <span className="stat-label">Hours Practiced</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-content">
                  <span className="stat-number">85%</span>
                  <span className="stat-label">Goal Progress</span>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="activity-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">🧘‍♀️</div>
                <div className="activity-content">
                  <h3>Vinyasa Flow Class</h3>
                  <p>Completed a 60-minute session with Sarah Johnson</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">🧘‍♂️</div>
                <div className="activity-content">
                  <h3>Meditation Session</h3>
                  <p>Practiced mindfulness for 20 minutes</p>
                  <span className="activity-time">Yesterday</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">🌿</div>
                <div className="activity-content">
                  <h3>Yin Yoga</h3>
                  <p>Deep stretching and relaxation session</p>
                  <span className="activity-time">3 days ago</span>
                </div>
              </div>
            </div>
          </section>

          {/* Upcoming Classes */}
          <section className="upcoming-section">
            <h2>Upcoming Classes</h2>
            <div className="upcoming-list">
              <div className="upcoming-item">
                <div className="upcoming-date">
                  <span className="date-day">15</span>
                  <span className="date-month">Dec</span>
                </div>
                <div className="upcoming-content">
                  <h3>Power Yoga</h3>
                  <p>With Emma Rodriguez • 9:00 AM</p>
                  <button className="btn-book">Book Now</button>
                </div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-date">
                  <span className="date-day">17</span>
                  <span className="date-month">Dec</span>
                </div>
                <div className="upcoming-content">
                  <h3>Restorative Yoga</h3>
                  <p>With Michael Chen • 6:00 PM</p>
                  <button className="btn-book">Book Now</button>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="actions-section">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <button className="action-btn">
                <div className="action-icon">📅</div>
                <span>Book a Class</span>
              </button>
              <button className="action-btn">
                <div className="action-icon">📊</div>
                <span>View Progress</span>
              </button>
              <button className="action-btn">
                <div className="action-icon">👥</div>
                <span>Join Community</span>
              </button>
              <button className="action-btn">
                <div className="action-icon">⚙️</div>
                <span>Settings</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}


