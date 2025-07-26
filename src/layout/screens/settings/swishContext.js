// SwishContext.js
import React, { createContext, useState } from 'react';

// 1. Create the context
export const SwishContext = createContext();

// 2. Create the provider component
export const SwishProvider = ({ children }) => {
  const [isSwishSaved, setIsSwishSaved] = useState(false);
  const [hasTriedToNavigate, setHasTriedToNavigate] = useState(false);
  const [recipientNumber, setSwishNumber] = useState("");
  const [recipientName, setSwishName] = useState("");
  const [message, setMessage] = useState("");
  const [hasInteractedSwishNumber, setHasInteractedSwishNumber] = useState(false);
  const [hasInteractedSwishName, setHasInteractedSwishName] = useState(false);
  const [hasInteractedMessage, setHasInteractedMessage] = useState(false);
  const [hasInteractedRadioButton, setHasInteractedRadioButton] = useState(false);
  const [useUnifiedButton, setUseUnifiedButton] = useState(false);
  const [savedSwishNumber, setSavedSwishNumber] = useState("");
  const [savedSwishName, setSavedSwishName] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [savedRadioOption, setSavedRadioOption] = useState("Swish");
  const [selectedOption, setSelectedOption] = useState("Swish");

  return (
    <SwishContext.Provider value={{
      isSwishSaved, setIsSwishSaved,
      hasTriedToNavigate, setHasTriedToNavigate,
      recipientNumber, setSwishNumber,
      recipientName, setSwishName,
      message, setMessage,
      hasInteractedSwishNumber, setHasInteractedSwishNumber,
      hasInteractedSwishName, setHasInteractedSwishName,
      hasInteractedMessage, setHasInteractedMessage,
      hasInteractedRadioButton, setHasInteractedRadioButton,
      useUnifiedButton, setUseUnifiedButton,
      savedSwishNumber, setSavedSwishNumber,
      savedSwishName, setSavedSwishName,
      savedMessage, setSavedMessage,
      savedRadioOption, setSavedRadioOption,
      selectedOption, setSelectedOption
    }}>
      {children}
    </SwishContext.Provider>
  );
};
