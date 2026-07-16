import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { getPeople, getPlanets, getVehicles } from "../store";
import { EntityCard } from "../components/EntityCard";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    getPeople(dispatch);
    getPlanets(dispatch);
    getVehicles(dispatch);
  }, []);

  return (
    <div style={{ padding: "24px" }}>
      <Section title="Characters" items={store.people} type="people" dispatch={dispatch} favorites={store.favorites} />
      <Section title="Planets" items={store.planets} type="planets" dispatch={dispatch} favorites={store.favorites} />
      <Section title="Vehicles" items={store.vehicles} type="vehicles" dispatch={dispatch} favorites={store.favorites} />
    </div>
  );
};

const Section = ({ title, items, type, dispatch, favorites }) => (
  <div style={{ marginBottom: "40px" }}>
    <h2 style={{ color: "#e94560", fontWeight: 700, marginBottom: "16px", textTransform: "uppercase" }}>
      {title}
    </h2>
    <div style={{ display: "flex", gap: "16px", overflowX: "auto", paddingBottom: "8px" }}>
      {items.length === 0
        ? Array(4).fill(null).map((_, i) => (
            <div key={i} style={{ minWidth: "200px", height: "280px", background: "#eee", borderRadius: "8px" }} />
          ))
        : items.map((item) => (
            <EntityCard
              key={item.id}
              item={item}
              type={type}
              dispatch={dispatch}
              isFavorite={favorites.some((f) => f.key === `${type}-${item.id}`)}
            />
          ))}
    </div>
  </div>
);