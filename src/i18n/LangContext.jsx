import React, { createContext, useContext } from 'react';
import { UI } from './ui.js';

const Ctx = createContext({ lang: 'zh', t: UI.zh, setLang: () => {} });

export function LangProvider({ lang, setLang, children }) {
  return (
    <Ctx.Provider value={{ lang, setLang, t: UI[lang] || UI.zh }}>{children}</Ctx.Provider>
  );
}

export const useI18n = () => useContext(Ctx);
