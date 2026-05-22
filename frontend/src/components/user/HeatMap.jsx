import React, { useEffect, useState,useRef } from "react";
import HeatMap from "@uiw/react-heat-map";
import Tooltip from "@uiw/react-tooltip";

const generateActivityData = (startDate, endDate) => {
  const data = [];
  let currentDate = new Date(startDate);
  const end = new Date(endDate);

  while (currentDate <= end) {
    const count = Math.floor(Math.random() * 20);
    data.push({
      date: currentDate.toISOString().split("T")[0],
      count,
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return data;
};

const GITHUB_COLORS = {
  0: "#161b22",
  1: "#0e4429",
  2: "#006d32",
  3: "#26a641",
  4: "#39d353",
};

const getPanelColors = (maxCount) => {
  const colors = { 0: GITHUB_COLORS[0] };
  const thresholds = [
    { max: 0.25, color: GITHUB_COLORS[1] },
    { max: 0.50, color: GITHUB_COLORS[2] },
    { max: 0.75, color: GITHUB_COLORS[3] },
    { max: 1.00, color: GITHUB_COLORS[4] },
  ];

  for (let i = 1; i <= maxCount; i++) {
    const ratio = i / maxCount;
    const match = thresholds.find((t) => ratio <= t.max);
    colors[i] = match ? match.color : GITHUB_COLORS[4];
  }

  return colors;
};

const HeatMapProfile = () => {
  const [activityData, setActivityData] = useState([]);
  const [panelColors, setPanelColors] = useState({});
  const [totalContribs, setTotalContribs] = useState(0);

  const today = new Date();

  const endDate = new Date(today);
  endDate.setMonth(endDate.getMonth() + 3);

  const startDate = new Date(endDate);
  startDate.setFullYear(endDate.getFullYear() - 1);

  useEffect(() => {
    const data = generateActivityData(startDate, today);
    setActivityData(data);

    const total = data.reduce((sum, d) => sum + d.count, 0);
    setTotalContribs(total);

    const maxCount = Math.max(...data.map((d) => d.count));
    setPanelColors(getPanelColors(maxCount));
  }, []);

  return (
    <>
      {/* Inject styles for empty cells and tooltip */}
      <style>{`
        .github-heatmap rect {
          stroke: #1e2530;
          stroke-width: 2px;
        }
        .github-heatmap text {
          fill: #7d8590 !important;
        }
        .hm-tooltip {
          background: #1b1f23 !important;
          border: 1px solid #30363d !important;
          border-radius: 6px !important;
          color: #e6edf3 !important;
          font-size: 12px !important;
          padding: 6px 10px !important;
          white-space: nowrap !important;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
        }
      `}</style>

      <div
        style={{
          background: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "8px",
          padding: "16px",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#e6edf3" }}>
            Contribution activity
          </span>
          <span style={{ fontSize: "12px", color: "#7d8590" }}>
            {totalContribs.toLocaleString()} contributions in the last year
          </span>
        </div>

        {/* Heatmap */}
        <HeatMap
          className="github-heatmap"
          value={activityData}
          startDate={startDate}
          endDate={endDate}
          weekLabels={["", "Mon", "", "Wed", "", "Fri", ""]}
          monthLabels={[
            "Jan","Feb","Mar","Apr","May","Jun",
            "Jul","Aug","Sep","Oct","Nov","Dec",
          ]}
          rectSize={11}
          space={2}
          rectProps={{ rx: 2 }}
          panelColors={panelColors}
          style={{
            width: "100%",
            color: "#7d8590",
            fontSize: "11px",
          }}
          renderBlock={(block, { date, count }) => {
            const dateObj = new Date(date);
            const isFuture = dateObj > today;
            const formatted = dateObj.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            });
            const label = isFuture
              ? `No contributions on ${formatted}`
              : count === 0
              ? `No contributions on ${formatted}`
              : `${count} contribution${count !== 1 ? "s" : ""} on ${formatted}`;

            return (
              <Tooltip placement="top" content={<span className="hm-tooltip">{label}</span>}>
                {block}
              </Tooltip>
            );
          }}
        />

        {/* Legend */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "4px",
            marginTop: "8px",
          }}
        >
          <span style={{ fontSize: "11px", color: "#7d8590" }}>Less</span>
          {Object.values(GITHUB_COLORS).map((color, i) => (
            <div
              key={i}
              style={{
                width: "11px",
                height: "11px",
                borderRadius: "2px",
                background: color,
                border: "1px solid #1e2530",
              }}
            />
          ))}
          <span style={{ fontSize: "11px", color: "#7d8590" }}>More</span>
        </div>
      </div>
    </>
  );
};

export default HeatMapProfile;