import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, DollarSign, Calendar, Users, Award, ShieldCheck } from 'lucide-react';

export const AnalyticsPanel: React.FC = () => {
  const { activeRole, artists, venues } = useApp();

  const isArtist = activeRole === 'artist' || activeRole === 'guest';

  // SVG Chart Mock Data coordinates
  const linePoints = "0,120 60,90 120,110 180,60 240,40 300,10";
  const linePointsLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  const renderArtistAnalytics = () => {
    return (
      <div className="analytics-layout animate-fade-in-up">
        {/* KPI Row */}
        <div className="metrics-grid-three">
          <div className="metric-box card-premium">
            <span className="metric-label">Estimated Revenue (YTD)</span>
            <div className="metric-value-row">
              <h3>₹1,42,000</h3>
              <span className="metric-change positive">📈 +18%</span>
            </div>
            <p className="metric-subtext">Direct payouts from Pune/Mumbai venues.</p>
          </div>

          <div className="metric-box card-premium">
            <span className="metric-label">Booking Acceptance Rate</span>
            <div className="metric-value-row">
              <h3>90%</h3>
              <span className="metric-change positive">✓ High Trust</span>
            </div>
            <p className="metric-subtext">Ranked top 5% in Pune city.</p>
          </div>

          <div className="metric-box card-premium">
            <span className="metric-label">Profile Strength View conversions</span>
            <div className="metric-value-row">
              <h3>1,450</h3>
              <span className="metric-change positive">⚡ Top Performer</span>
            </div>
            <p className="metric-subtext">Views translated into booking queries.</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="charts-grid-two">
          {/* Line Chart: Profile Views */}
          <div className="chart-card card-premium">
            <h4>Profile Views (Past 6 Months)</h4>
            <div className="svg-chart-container">
              <svg viewBox="0 0 320 150" className="svg-chart">
                {/* Grid Lines */}
                <line x1="0" y1="30" x2="320" y2="30" stroke="#F1F1EF" strokeWidth="1" />
                <line x1="0" y1="75" x2="320" y2="75" stroke="#F1F1EF" strokeWidth="1" />
                <line x1="0" y1="120" x2="320" y2="120" stroke="#F1F1EF" strokeWidth="1" />

                {/* Line Path */}
                <polyline
                  fill="none"
                  stroke="var(--primary-color)"
                  strokeWidth="3"
                  points={linePoints}
                />
                
                {/* Dots on Path */}
                <circle cx="0" cy="120" r="4" fill="var(--primary-color)" />
                <circle cx="60" cy="90" r="4" fill="var(--primary-color)" />
                <circle cx="120" cy="110" r="4" fill="var(--primary-color)" />
                <circle cx="180" cy="60" r="4" fill="var(--primary-color)" />
                <circle cx="240" cy="40" r="4" fill="var(--primary-color)" />
                <circle cx="300" cy="10" r="4" fill="var(--primary-color)" />
              </svg>
              <div className="chart-labels-row">
                {linePointsLabels.map(l => <span key={l}>{l}</span>)}
              </div>
            </div>
          </div>

          {/* Bar Chart: Revenue */}
          <div className="chart-card card-premium">
            <h4>Monthly Performance Payouts (INR)</h4>
            <div className="bar-chart-container">
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '50%' }}></div>
                <span>Jan</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '70%' }}></div>
                <span>Feb</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '40%' }}></div>
                <span>Mar</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '80%' }}></div>
                <span>Apr</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '95%' }}></div>
                <span>May</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '100%' }}></div>
                <span>Jun</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats breakdown */}
        <div className="stats-breakdown-card card-premium">
          <h4>Career Performance Summary</h4>
          <div className="breakdown-grid">
            <div className="b-item">
              <span>Best Performing Month</span>
              <strong>May 2026 (₹38,000)</strong>
            </div>
            <div className="b-item">
              <span>Top Booking Partner Venue</span>
              <strong>The High Spirits Cafe, Pune</strong>
            </div>
            <div className="b-item">
              <span>Average Fee Per Slot</span>
              <strong>₹12,500</strong>
            </div>
            <div className="b-item">
              <span>Repeat Booking Rate</span>
              <strong>64% of venues re-book</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderVenueAnalytics = () => {
    return (
      <div className="analytics-layout animate-fade-in-up">
        {/* KPI Row */}
        <div className="metrics-grid-three">
          <div className="metric-box card-premium">
            <span className="metric-label">Total Talent Spend (YTD)</span>
            <div className="metric-value-row">
              <h3>₹2,84,000</h3>
              <span className="metric-change positive">📈 In Budget</span>
            </div>
            <p className="metric-subtext">Spent on 42 unique live events.</p>
          </div>

          <div className="metric-box card-premium">
            <span className="metric-label">Repeat Performer Ratio</span>
            <div className="metric-value-row">
              <h3>75%</h3>
              <span className="metric-change positive">✓ High Loyalty</span>
            </div>
            <p className="metric-subtext">Reduces sound check coordination friction.</p>
          </div>

          <div className="metric-box card-premium">
            <span className="metric-label">Roster Applications Received</span>
            <div className="metric-value-row">
              <h3>382</h3>
              <span className="metric-change positive">⚡ Roster Growth</span>
            </div>
            <p className="metric-subtext">Performers registered to Pune listing.</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="charts-grid-two">
          {/* Bar Chart: Budget Spend */}
          <div className="chart-card card-premium">
            <h4>Live Music Monthly Spend (INR)</h4>
            <div className="bar-chart-container">
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '60%' }}></div>
                <span>Jan</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '80%' }}></div>
                <span>Feb</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '50%' }}></div>
                <span>Mar</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '90%' }}></div>
                <span>Apr</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '100%' }}></div>
                <span>May</span>
              </div>
              <div className="bar-column">
                <div className="bar-fill bg-blue" style={{ height: '75%' }}></div>
                <span>Jun</span>
              </div>
            </div>
          </div>

          {/* Table: Curation Breakdown */}
          <div className="chart-card card-premium">
            <h4>Genre & Attendance Performance</h4>
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Genre Category</th>
                  <th>Shows Hosted</th>
                  <th>Avg Attendance</th>
                  <th>Revenue Margin</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sufi / Acoustic</td>
                  <td>18</td>
                  <td>220 guests</td>
                  <td className="text-success">High (85%)</td>
                </tr>
                <tr>
                  <td>Tech House / DJ</td>
                  <td>12</td>
                  <td>380 guests</td>
                  <td className="text-success">Very High (92%)</td>
                </tr>
                <tr>
                  <td>Stand-up Comedy</td>
                  <td>8</td>
                  <td>140 guests</td>
                  <td>Med (60%)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Venue stats breakdown */}
        <div className="stats-breakdown-card card-premium">
          <h4>Venue Curation Roster Summary</h4>
          <div className="breakdown-grid">
            <div className="b-item">
              <span>Most Popular Performer Genre</span>
              <strong>Acoustic Sufi / Bollywood Retro</strong>
            </div>
            <div className="b-item">
              <span>Top Re-booked Artist</span>
              <strong>Aditi Sharma (Aditi Live)</strong>
            </div>
            <div className="b-item">
              <span>Average Soundcheck time</span>
              <strong>22 minutes</strong>
            </div>
            <div className="b-item">
              <span>Application Conversion Rate</span>
              <strong>14% accepted into Pipeline</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="analytics-wrapper container">
      <div className="analytics-header text-center">
        <h1>{isArtist ? 'Artist Career Analytics' : 'Venue Performance Analytics'}</h1>
        <p className="subtitle">Track metrics, financial payouts, and conversion ratios on the reputation network.</p>
      </div>

      {isArtist ? renderArtistAnalytics() : renderVenueAnalytics()}

      <style>{`
        .analytics-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .analytics-header {
          margin-bottom: 2.5rem;
        }

        .analytics-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
        }

        .analytics-header .subtitle {
          color: var(--text-secondary);
        }

        /* KPI grids */
        .metrics-grid-three {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .metric-subtext {
          font-size: 0.7rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }

        /* Chart styles */
        .charts-grid-two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .chart-card {
          padding: 2rem;
        }

        .chart-card h4 {
          font-size: 1rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }

        /* Line chart SVG container */
        .svg-chart-container {
          position: relative;
          padding: 0.5rem 0;
        }

        .svg-chart {
          width: 100%;
          height: 150px;
          overflow: visible;
        }

        .chart-labels-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-top: 0.75rem;
          padding: 0 0.5rem;
        }

        /* Bar chart styling */
        .bar-chart-container {
          display: flex;
          height: 150px;
          justify-content: space-between;
          align-items: flex-end;
          padding: 0.5rem 1rem;
          border-bottom: 1px solid var(--border-dark);
        }

        .bar-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          justify-content: flex-end;
          width: 36px;
        }

        .bar-fill {
          width: 100%;
          background: linear-gradient(0deg, var(--primary-color) 0%, #FF9F1C 100%);
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
          transition: height 0.5s ease;
        }

        .bar-fill.bg-blue {
          background: linear-gradient(0deg, #2563EB 0%, #60A5FA 100%);
        }

        .bar-column span {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-top: 0.5rem;
        }

        /* Table */
        .analytics-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
          text-align: left;
        }

        .analytics-table th {
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--text-secondary);
          border-bottom: 2px solid var(--border-dark);
          padding: 0.5rem;
        }

        .analytics-table td {
          padding: 0.75rem 0.5rem;
          border-bottom: 1px solid var(--border-color);
          font-weight: 500;
        }

        /* Summary details card */
        .stats-breakdown-card {
          padding: 2.5rem;
        }

        .stats-breakdown-card h4 {
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }

        .breakdown-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .b-item {
          display: flex;
          flex-direction: column;
        }

        .b-item span {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
        }

        .b-item strong {
          font-size: 1rem;
          color: var(--dark-color);
          margin-top: 0.25rem;
        }

        @media (max-width: 900px) {
          .metrics-grid-three, .charts-grid-two, .breakdown-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
