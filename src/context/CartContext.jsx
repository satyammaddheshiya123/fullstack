import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "frame-and-focus:cart";

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.slug === action.slug);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.slug === action.slug ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { slug: action.slug, qty: 1 }] };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.slug !== action.slug) };
    case "SET_QTY":
      return {
        items: state.items
          .map((i) =>
            i.slug === action.slug ? { ...i, qty: Math.max(1, action.qty) } : i
          )
          .filter((i) => i.qty > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({
      items: state.items,
      count: state.items.reduce((sum, i) => sum + i.qty, 0),
      add: (slug) => dispatch({ type: "ADD", slug }),
      remove: (slug) => dispatch({ type: "REMOVE", slug }),
      setQty: (slug, qty) => dispatch({ type: "SET_QTY", slug, qty }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [state]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
