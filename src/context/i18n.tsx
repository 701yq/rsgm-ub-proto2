import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type Lang = "id" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void };

const I18nCtx = createContext<Ctx | null>(null);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = (localStorage.getItem("lang") || "id").toLowerCase();
    return (saved === "en" ? "en" : "id") as Lang;
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  useEffect(() => {
    // update atribut <html lang="..."> supaya SEO/assistive tech paham
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
};

export const useLang = () => {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
};
