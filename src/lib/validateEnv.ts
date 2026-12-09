/**
 * Validate that all required EmailJS environment variables are set
 * Call this in main.tsx to catch configuration errors early
 */
export const validateEmailJSConfig = () => {
  const requiredVars = {
    VITE_EMAILJS_SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    VITE_EMAILJS_ADMIN_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID,
    VITE_EMAILJS_USER_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID,
    VITE_EMAILJS_PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  };

  const missing = Object.entries(requiredVars)
    .filter(([_, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    console.error('❌ Missing EmailJS environment variables:', missing);
    console.warn('⚠️ Email functionality will not work. Please check your .env file.');
    return false;
  }

  console.log('✅ EmailJS configuration validated successfully');
  return true;
};
