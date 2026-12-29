import { useTranslation } from "react-i18next";
import React, { useState } from "react";

const Register = ({ onSuccess, onSwitchToLogin }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    role: "client", // "client" ou "artisane"
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.password
    ) {
      setError(t("auth.errFillAll"));
      return;
    }

    if (formData.password.length < 6) {
      setError(t("auth.errPassLength"));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t("auth.errPassMatch"));
      return;
    }

    onSuccess(formData.fullName.trim());
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2 className="auth-title">{t("auth.createAccount")}</h2>

      {error && <div className="auth-error">{error}</div>}

      {/* Choix du rôle : Client ou Artisane */}
      <div className="role-selector">
        <label
          className={`role-option ${formData.role === "client" ? "selected" : ""}`}
        >
          <input
            type="radio"
            name="role"
            value="client"
            checked={formData.role === "client"}
            onChange={handleChange}
          />
          {t("auth.client")}{" "}
        </label>
        <label
          className={`role-option ${formData.role === "artisane" ? "selected" : ""}`}
        >
          <input
            type="radio"
            name="role"
            value="artisane"
            checked={formData.role === "artisane"}
            onChange={handleChange}
          />
          {t("auth.artisane")}
        </label>
      </div>

      <div className="form-group">
        <label htmlFor="fullName">{t("auth.fullName")}</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="Ex: Fatima Zahra"
          value={formData.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">{t("auth.phone")}</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="06 00 00 00 00"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">{t("auth.emailOptional")}</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="exemple@email.com"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="reg-password">{t("auth.password")}</label>
        <input
          type="password"
          id="reg-password"
          name="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword">{t("auth.confirmPassword")} *</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn-primary">
        {t("auth.registerTab")}
      </button>

      <p className="auth-footer-text">
        {t("auth.alreadyAccount")}{" "}
        <button type="button" className="link-btn" onClick={onSwitchToLogin}>
          {t("auth.loginTab")}
        </button>
      </p>
    </form>
  );
};

export default Register;
