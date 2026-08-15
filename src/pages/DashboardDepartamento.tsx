import { Link } from "react-router-dom";
import { mockDepartments } from "../utils/mockData";

function DashboardDepartamento() {
  const total = mockDepartments.length;
  const active = mockDepartments.filter((d) => d.status === "active").length;
  const onLeave = mockDepartments.filter((d) => d.status === "on_leave").length;

  const stats = [
    {
      label: "Total departamentos",
      value: total,
      color: "#dbeafe",
      textColor: "#1e40af",
    },
    {
      label: " Departamentos activos",
      value: active,
      color: "#dcfce7",
      textColor: "#166534",
    },
    {
      label: " Departamentos inactivos",
      value: onLeave,
      color: "#fef9c3",
      textColor: "#854d0e",
    },
  ];

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "#1e293b", marginBottom: "24px" }}>Dashboard</h2>

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "32px",
          flexWrap: "wrap",
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: stat.color,
              padding: "24px",
              borderRadius: "12px",
              minWidth: "160px",
              flex: 1,
            }}
          >
            <p
              style={{
                margin: "0 0 4px",
                color: stat.textColor,
                fontSize: "14px",
              }}
            >
              {stat.label}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "36px",
                fontWeight: 700,
                color: stat.textColor,
              }}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <Link
          to="/"
          style={{
            padding: "10px 20px",
            background: "#1e40af",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          Ver departamentos →
        </Link>
      </div>
    </div>
  );
}

export default DashboardDepartamento;
