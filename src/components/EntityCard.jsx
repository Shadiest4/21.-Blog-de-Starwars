import React from "react";
import { useNavigate } from "react-router-dom";

export const EntityCard = ({ item, type, dispatch, isFavorite }) => {
  const navigate = useNavigate();

  const imgSrc = `https://starwars-visualguide.com/assets/img/${
    type === "people" ? "characters" : type
  }/${item.id}.jpg`;

  const details = type === "people"
    ? [
        { label: "Gender", value: item.gender },
        { label: "Hair Color", value: item.hair_color },
        { label: "Eye Color", value: item.eye_color },
      ]
    : type === "planets"
    ? [
        { label: "Population", value: item.population },
        { label: "Terrain", value: item.terrain },
        { label: "Climate", value: item.climate },
      ]
    : [
        { label: "Model", value: item.model },
        { label: "Crew", value: item.crew },
        { label: "Passengers", value: item.passengers },
      ];

  return (
    <div style={{
      minWidth: "200px",
      maxWidth: "200px",
      borderRadius: "8px",
      overflow: "hidden",
      border: "1px solid #ddd",
      background: "#fff",
      flexShrink: 0,
    }}>
      {/* Contenedor de imagen con altura fija para evitar layout shift */}
      <div style={{ width: "100%", height: "160px", background: "#ccc", flexShrink: 0, overflow: "hidden" }}>
        <img
          src={imgSrc}
          alt={item.name}
          onError={(e) => { e.target.style.display = "none"; }}
          style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}
        />
      </div>

      <div style={{ padding: "12px" }}>
        <h5 style={{ fontWeight: 700, marginBottom: "8px", fontSize: "15px" }}>{item.name}</h5>
        {details.map((d) => (
          <p key={d.label} style={{ fontSize: "12px", color: "#555", margin: "2px 0" }}>
            <strong>{d.label}:</strong> {d.value || "n/a"}
          </p>
        ))}
        <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
          <button
            onClick={() => navigate(`/detail/${type}/${item.id}`)}
            style={{
              flex: 1,
              padding: "6px",
              background: "#fff",
              border: "1px solid #1a1a2e",
              borderRadius: "4px",
              fontSize: "12px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Learn more!
          </button>
          <button
            onClick={() => dispatch({ type: "toggle_favorite", payload: { id: item.id, type, name: item.name } })}
            style={{
              padding: "6px 10px",
              background: isFavorite ? "#e94560" : "#fff",
              border: `1px solid ${isFavorite ? "#e94560" : "#ddd"}`,
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
};