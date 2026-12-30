import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Login from "./login";
import Register from "./register";
import "./styles.css";

const Authentication = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language === "ar";

const toggleLanguage = async () => {
  try {
    const newLang = i18n.language === "fr" ? "ar" : "fr";
    await i18n.changeLanguage(newLang);
  } catch (error) {
    console.error("Erreur de changement de langue", error);
  }
};

  return (
    <div className="auth-container" dir={isRTL ? "rtl" : "ltr"}>
      <div className="auth-card">
        <p>
          {isRTL
            ? "نسخة تجريبية. استعمل بيانات وهمية."
            : "Démo locale. Utilisez des données fictives."}
        </p>
        {/* Bouton de changement de langue */}
        <div className="lang-switch">
          <button type="button" onClick={toggleLanguage} className="lang-btn">
            {i18n.language === "fr" ? "العربية" : "Français"}
          </button>
        </div>

        <div className="auth-header">
          <h1 className="auth-brand-ar">سوق الغزل</h1>
          <p className="auth-brand-fr">Souk L'ghzal</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            {t("auth.loginTab")}
          </button>
          <button
            type="button"
            className={`auth-tab ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            {t("auth.registerTab")}
          </button>
        </div>

        {isLogin ? (
          <Login
            onSuccess={onSuccess}
            onSwitchToRegister={() => setIsLogin(false)}
          />
        ) : (
          <Register
            onSuccess={onSuccess}
            onSwitchToLogin={() => setIsLogin(true)}
          />
        )}
      </div>
    </div>
  );
};

export default Authentication;
