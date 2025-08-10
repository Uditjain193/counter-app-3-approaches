import { createContext, useState } from "react";

export const GlobalContext = createContext();

export default function GlobalState({ children }) {
  const [count, setcount] = useState(0);
  function handleMinus() {
    setcount((prev) => prev - 1);
  }
  function handlePlus() {
    setcount((prev) => prev + 1);
  }
  return (
    <GlobalContext.Provider value={{ count, handleMinus, handlePlus }}>
      {children}
    </GlobalContext.Provider>
  );
}
