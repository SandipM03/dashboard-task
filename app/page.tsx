import StatCard from "./components/StatCard";
import LineChart from "./components/LineChart";
import BarChart from "./components/BarChart";
import Badge from "./components/Badge";
import {
  statsCards,
  monthlyRevenue,
  eventBookings,
  recentBookings,
  artistApplications,
} from "@/data/data";

export default function DashboardPage() {
  return (
    <div id="dashboard-page">
     
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>
      <div  className="stats-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {statsCards.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div
        className="charts-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        <div className="card">
          <h2 className="card-title">Monthly Revenue</h2>
          <LineChart data={monthlyRevenue} />
        </div>

        <div className="card">
          <h2 className="card-title">Event Bookings</h2>
          <BarChart data={eventBookings} />
        </div>
      </div>
      <div
        className="tables-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div className="card">
          <h2 className="card-title">Recent Bookings</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Client</th>
                <th>Artist</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td style={{ fontWeight: 500, color: "#6B7280" }}>{booking.id}</td>
                  <td>{booking.client}</td>
                  <td>{booking.artist}</td>
                  <td>
                    <Badge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 className="card-title">New Artist Applications</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {artistApplications.map((app) => (
                <tr key={app.name}>
                  <td style={{ fontWeight: 500 }}>{app.name}</td>
                  <td>{app.category}</td>
                  <td>
                    <Badge status={app.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
