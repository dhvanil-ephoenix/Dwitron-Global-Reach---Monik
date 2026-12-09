import emailjs from '@emailjs/browser';

// Initialize EmailJS with security settings
emailjs.init({
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  blockHeadless: true,
  limitRate: {
    throttle: 10000,
  },
});

const EMAIL_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  adminTemplateId: import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID,
  userTemplateId: import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export interface InquiryFormData {
  name: string;
  phone: string;
  email?: string;
  product?: string;
  message?: string;
  source: 'quote_form' | 'contact_page';
}

const getCommonTemplateParams = (formData: InquiryFormData) => ({
  name: formData.name,
  phone: formData.phone,
  email: formData.email || 'Not provided',
  product: formData.product || 'Not specified',
  message: formData.message || 'No message provided',
  source: formData.source === 'quote_form' ? 'Quote Form (Modal)' : 'Contact Page',
  timestamp: new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'long',
  }),
});

/**
 * Sends admin inquiry email and user thank-you email (if user email is provided).
 */
export const sendInquiryEmail = async (formData: InquiryFormData) => {
  const commonParams = getCommonTemplateParams(formData);

  try {
    // 1) Send inquiry details to admin
    const adminResponse = await emailjs.send(
      EMAIL_CONFIG.serviceId,
      EMAIL_CONFIG.adminTemplateId,
      commonParams,
      {
        publicKey: EMAIL_CONFIG.publicKey,
      }
    );

    console.log('✅ Admin email sent:', adminResponse.status, adminResponse.text);

    // 2) Send thank-you email to user (only if email exists)
    let userResponse: Awaited<ReturnType<typeof emailjs.send>> | null = null;

    if (formData.email && formData.email.trim()) {
      const userTemplateParams = {
        ...commonParams,
        to_email: formData.email,
      };

      try {
        userResponse = await emailjs.send(
          EMAIL_CONFIG.serviceId,
          EMAIL_CONFIG.userTemplateId,
          userTemplateParams,
          {
            publicKey: EMAIL_CONFIG.publicKey,
          }
        );
        console.log('✅ User thank-you email sent:', userResponse.status, userResponse.text);
      } catch (userMailError) {
        // Do not fail the whole flow if thank-you email fails.
        console.error('⚠️ User thank-you email failed:', userMailError);
      }
    }

    return {
      success: true,
      adminResponse,
      userResponse,
    };
  } catch (error) {
    console.error('❌ Admin inquiry email failed:', error);
    throw error;
  }
};

export default emailjs;
