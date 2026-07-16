const BASE_URL = "https://www.swapi.tech/api";

export const initialStore = () => ({
  people: [],
  planets: [],
  vehicles: [],
  favorites: [],
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_people":
      return { ...store, people: action.payload };
    case "set_planets":
      return { ...store, planets: action.payload };
    case "set_vehicles":
      return { ...store, vehicles: action.payload };
    case "toggle_favorite": {
      const { id, type, name } = action.payload;
      const key = `${type}-${id}`;
      const exists = store.favorites.find((f) => f.key === key);
      return {
        ...store,
        favorites: exists
          ? store.favorites.filter((f) => f.key !== key)
          : [...store.favorites, { key, id, type, name }],
      };
    }
    default:
      throw Error("Unknown action: " + action.type);
  }
}

// ── Actions ──

export const getPeople = async (dispatch) => {
  const resp = await fetch(`${BASE_URL}/people/?page=1&limit=10`);
  const data = await resp.json();
  const results = await Promise.all(
    data.results.map((r) =>
      fetch(r.url).then((res) => res.json()).then((d) => ({ id: r.uid, ...d.result.properties }))
    )
  );
  dispatch({ type: "set_people", payload: results });
};

export const getPlanets = async (dispatch) => {
  const resp = await fetch(`${BASE_URL}/planets/?page=1&limit=10`);
  const data = await resp.json();
  const results = await Promise.all(
    data.results.map((r) =>
      fetch(r.url).then((res) => res.json()).then((d) => ({ id: r.uid, ...d.result.properties }))
    )
  );
  dispatch({ type: "set_planets", payload: results });
};

export const getVehicles = async (dispatch) => {
  const resp = await fetch(`${BASE_URL}/vehicles/?page=1&limit=10`);
  const data = await resp.json();
  const results = await Promise.all(
    data.results.map((r) =>
      fetch(r.url).then((res) => res.json()).then((d) => ({ id: r.uid, ...d.result.properties }))
    )
  );
  dispatch({ type: "set_vehicles", payload: results });
};