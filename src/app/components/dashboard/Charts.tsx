import { useState } from "react";
type chartProps = {
  change: number;
};
import { Tooltip, AreaChart, Area } from "recharts";

const Charts: React.FC<chartProps> = ({ change }) => {
  const isPositive = change >= 0;

  const [data, setData] = useState([
    { name: "Jan", value: 400 },
    { name: "Feb", value: 300 },
    { name: "Mar", value: 200 },
    { name: "Apr", value: 278 },
    { name: "May", value: 190 },
  ]);
  return (
    <AreaChart
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
      style={{
        width: "100%",
        maxWidth: "300px",
        maxHeight: "100px",
        aspectRatio: 1.618,
      }}
      responsive
    >
      <defs>
        {/* Define the gradient */}
        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#ff5f6d" stopOpacity={1} />
          <stop offset="95%" stopColor="#dd2476" stopOpacity={0.2} />
        </linearGradient>
      </defs>
      <Tooltip />
      <Area
        type="monotone"
        dataKey="value"
        stroke={`${isPositive ? "#ff5f6d" : "#e40014"}`}
        fill={`${isPositive ? "url(#colorGradient)" : "url(#colorGradient)"}`}
      />
    </AreaChart>
  );
};

export default Charts;
