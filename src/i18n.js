import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      auth: {
        demoReset: "Aucun mot de passe enregistré en mode démo.",
        loginTab: "Se connecter",
        registerTab: "S'inscrire",
        welcomeBack: "Bon retour parmi nous",
        createAccount: "Créer un compte",
        identifier: "Email ou Téléphone",
        identifierPlaceholder: "exemple@email.com ou 06...",
        password: "Mot de passe",
        confirmPassword: "Confirmer le mot de passe",
        show: "Voir",
        hide: "Masquer",
        forgotPassword: "Mot de passe oublié ?",
        noAccount: "Vous n'avez pas de compte ?",
        alreadyAccount: "Déjà inscrit ?",
        fullName: "Nom complet *",
        phone: "Téléphone *",
        emailOptional: "Email (optionnel)",
        client: "Client",
        artisane: "Artisane / Vendeuse",
        errFillAll: "Veuillez remplir tous les champs.",
        errPassLength: "Le mot de passe doit contenir au moins 6 caractères.",
        errPassMatch: "Les mots de passe ne correspondent pas.",
      },
    },
  },
  ar: {
    translation: {
      auth: {
        demoReset: "لا يتم حفظ كلمات المرور في النسخة التجريبية.",
        loginTab: "تسجيل الدخول",
        registerTab: "إنشاء حساب",
        welcomeBack: "مرحباً بعودتك",
        createAccount: "إنشاء حساب جديد",
        identifier: "البريد الإلكتروني أو رقم الهاتف",
        identifierPlaceholder: "exemple@email.com أو 06...",
        password: "كلمة المرور",
        confirmPassword: "تأكيد كلمة المرور",
        show: "إظهار",
        hide: "إخفاء",
        forgotPassword: "نسيت كلمة المرور؟",
        noAccount: "ليس لديك حساب؟",
        alreadyAccount: "لديك حساب بالفعل؟",
        fullName: "الاسم الكامل *",
        phone: "رقم الهاتف *",
        emailOptional: "البريد الإلكتروني (اختياري)",
        client: "زبون",
        artisane: "حرفية / بائعة",
        errFillAll: "يرجى ملء جميع الحقول المطلوبة.",
        errPassLength: "يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل.",
        errPassMatch: "كلمتا المرور غير متطابقتين.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "fr", // Langue par défaut
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
