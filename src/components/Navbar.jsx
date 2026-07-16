import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();
  const { favorites } = store;

  return (
    <nav style={{
      background: "#1a1a2e",
      padding: "12px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        <span style={{ color: "#e94560", fontWeight: 800, fontSize: "20px", letterSpacing: "2px" }}>
          STAR WARS
        </span>
      </Link>

      {/* Favorites dropdown */}
      <div style={{ position: "relative" }}>
        <button
          style={{
            background: "#e94560",
            border: "none",
            color: "#fff",
            padding: "8px 16px",
            borderRadius: "6px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
          onClick={(e) => {
            const menu = document.getElementById("fav-menu");
            menu.style.display = menu.style.display === "block" ? "none" : "block";
            e.stopPropagation();
          }}
        >
          ♥ Favorites
          <span style={{
            background: "#fff",
            color: "#e94560",
            borderRadius: "50%",
            width: "20px",
            height: "20px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            fontWeight: 700,
          }}>
            {favorites.length}
          </span>
        </button>

        <div
          id="fav-menu"
          style={{
            display: "none",
            position: "absolute",
            right: 0,
            top: "calc(100% + 8px)",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            minWidth: "240px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            zIndex: 1000,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {favorites.length === 0 ? (
            <p style={{ padding: "16px", color: "#aaa", textAlign: "center", margin: 0 }}>
              No favorites yet
            </p>
          ) : (
            favorites.map((fav) => (
              <div
                key={fav.key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 16px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <Link
                  to={`/detail/${fav.type}/${fav.id}`}
                  style={{ textDecoration: "none", color: "#1a1a2e", fontWeight: 500, fontSize: "14px" }}
                  onClick={() => { document.getElementById("fav-menu").style.display = "none"; }}
                >
                  {fav.name}
                  <span style={{ marginLeft: "8px", fontSize: "11px", color: "#aaa", textTransform: "capitalize" }}>
                    ({fav.type})
                  </span>
                </Link>
                <button
                  onClick={() => dispatch({ type: "toggle_favorite", payload: fav })}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#e94560",
                    cursor: "pointer",
                    fontSize: "16px",
                    padding: "0 4px",
                  }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </nav>
  );
};