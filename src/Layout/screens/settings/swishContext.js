// SwishContext.js
import React, { createContext, useState } from 'react';

// 1. Create the context
export const SwishContext = createContext();

// 2. Create the provider component
export const SwishProvider = ({ children }) => {
  const [isSwishSaved, setIsSwishSaved] = useState(false);

  return (
    <SwishContext.Provider value={{ isSwishSaved, setIsSwishSaved }}>
      {children}
    </SwishContext.Provider>
  );
};
