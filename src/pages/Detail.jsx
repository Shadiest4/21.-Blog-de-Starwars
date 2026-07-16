import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BASE_URL = "https://www.swapi.tech/api";

export const Detail = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [entity, setEntity] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/${type}/${id}`)
      .then((r) => r.json())
      .then((data) => setEntity(data.result.properties));
  }, [type, id]);

  if (!entity) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", color: "#888" }}>
      Loading...
    </div>
  );

  const fields = Object.entries(entity).filter(
    ([key]) => !["url", "created", "edited", "homeworld", "films", "species", "starships", "vehicles", "residents", "pilots"].includes(key)
  );

  return (
    <div style={{ padding: "40px 24px", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ display: "flex", gap: "32px", marginBottom: "40px" }}>
        <img
          src={`https://starwars-visualguide.com/assets/img/${
            type === "people" ? "characters" : type
          }/${id}.jpg`}
          alt={entity.name}
          onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=No+Image"; }}
          style={{ width: "280px", height: "380px", objectFit: "cover", borderRadius: "12px", flexShrink: 0 }}
        />
        <div>
          <h1 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "16px", textTransform: "uppercase" }}>
            {entity.name}
          </h1>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <tbody>
              {fields.map(([key, value]) => (
                <tr key={key} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "8px 16px 8px 0", fontWeight: 600, color: "#888", textTransform: "capitalize", whiteSpace: "nowrap" }}>
                    {key.replace(/_/g, " ")}
                  </td>
                  <td style={{ padding: "8px 0", color: "#333" }}>{value || "n/a"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={() => navigate(-1)}
        style={{
          background: "#1a1a2e",
          color: "#fff",
          border: "none",
          padding: "10px 24px",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        ← Back
      </button>
    </div>
  );
};