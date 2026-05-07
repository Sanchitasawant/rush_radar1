import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [stationData, setStationData] = useState(null);
  const [peakData, setPeakData] = useState(null);

  useEffect(() => {

    axios.get("http://127.0.0.1:8000/api/crowd-stats/")
    .then(res => {
      setStationData({
        labels: res.data.stations,
        datasets: [
          {
            label: "Crowd Level",
            data: res.data.crowd,
            backgroundColor: [
              "#ff4d4d",
              "#ff944d",
              "#00c896",
              "#3b82f6",
              "#a855f7"
            ],
            borderRadius: 8,
            barThickness: 45
          }
        ]
      });
    });

    axios.get("http://127.0.0.1:8000/api/peak-hours/")
    .then(res => {
      setPeakData({
        labels: res.data.times,
        datasets: [
          {
            label: "Peak Frequency",
            data: res.data.counts,
            backgroundColor: "#00bfff",
            borderRadius: 8,
            barThickness: 45
          }
        ]
      });
    });

  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: "#cbd5e1"
        },
        grid: {
          display: false
        }
      },
      y: {
        ticks: {
          color: "#cbd5e1"
        },
        grid: {
          color: "rgba(255,255,255,0.08)"
        }
      }
    }
  };

  if (!stationData || !peakData) {
    return (
      <div style={{
        height: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontSize: "28px",
        fontWeight: "bold"
      }}>
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      padding: "40px",
      fontFamily: "Arial"
    }}>

      {/* Header */}
      <div style={{
        marginBottom: "35px"
      }}>
        <h1 style={{
          color: "white",
          fontSize: "40px",
          marginBottom: "10px"
        }}>
          Mumbai Railway Analytics Dashboard 🚆
        </h1>

        <p style={{
          color: "#94a3b8",
          fontSize: "17px"
        }}>
          Monitor crowd levels, rush hours and train insights in real-time
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
        marginBottom: "35px"
      }}>

        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <p style={{color:"#94a3b8"}}>Total Stations</p>
          <h1 style={{color:"white", fontSize:"36px"}}>42</h1>
        </div>

        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <p style={{color:"#94a3b8"}}>Peak Rush</p>
          <h1 style={{color:"#ff4d4d", fontSize:"36px"}}>HIGH</h1>
        </div>

        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <p style={{color:"#94a3b8"}}>Active Trains</p>
          <h1 style={{color:"#00c896", fontSize:"36px"}}>126</h1>
        </div>

        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <p style={{color:"#94a3b8"}}>Avg Delay</p>
          <h1 style={{color:"#00bfff", fontSize:"36px"}}>5m</h1>
        </div>

      </div>

      {/* Charts Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "25px"
      }}>

        {/* Crowd Chart */}
        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}>
            <h2 style={{color:"white"}}>
              📊 Crowd Analytics
            </h2>

            <span style={{
              color:"#00c896",
              background:"#0b2b25",
              padding:"6px 12px",
              borderRadius:"10px",
              fontSize:"14px"
            }}>
              Live
            </span>
          </div>

          <Bar data={stationData} options={options} />

        </div>

        {/* Peak Hours */}
        <div style={{
          background: "#111c2e",
          padding: "25px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}>
            <h2 style={{color:"white"}}>
              ⏰ Peak Hour Detection
            </h2>

            <span style={{
              color:"#00bfff",
              background:"#082f49",
              padding:"6px 12px",
              borderRadius:"10px",
              fontSize:"14px"
            }}>
              Updated
            </span>
          </div>

          <Bar data={peakData} options={options} />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;