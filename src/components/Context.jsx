import { createContext, useState } from "react";

export const Context = createContext();

function ContextProvider({ children }) {

  const [active, setactive] = useState(false);      // album opened
  const [musicData, setdata] = useState(null);     // selected song
  const [albumData, setData] = useState(null);     // selected album

  return (
    <Context.Provider
      value={{
        active,
        setactive,
        musicData,
        setdata,
        albumData,
        setData
      }}
    >
      {children}
    </Context.Provider>
  );
}

export default ContextProvider;
