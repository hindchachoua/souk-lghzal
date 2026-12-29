import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const Login = ({ onSuccess, onSwitchToRegister }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.identifier.trim() || !formData.password.trim()) {
      setError(t("auth.errFillAll"));
      return;
    }
    onSuccess(formData.identifier.trim());
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2 className="auth-title">{t("auth.welcomeBack")}</h2>

      {error && <div className="auth-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="identifier">{t("auth.identifier")}</label>
        <input
          type="text"
          id="identifier"
          name="identifier"
          placeholder={t("auth.identifierPlaceholder")}
          value={formData.identifier}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">{t("auth.password")}</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? t("auth.hide") : t("auth.show")}
          </button>
        </div>
      </div>

      <div className="form-options">
        <button
          type="button"
          className="link-btn"
          onClick={() => setError(t("auth.demoReset"))}
        >
          {t("auth.forgotPassword")}
        </button>
      </div>

      <button type="submit" className="btn-primary">
        {t("auth.loginTab")}
      </button>

      <p className="auth-footer-text">
        {t("auth.noAccount")}{" "}
        <button type="button" className="link-btn" onClick={onSwitchToRegister}>
          {t("auth.createAccount")}
        </button>
      </p>
    </form>
  );
};

export default Login;
