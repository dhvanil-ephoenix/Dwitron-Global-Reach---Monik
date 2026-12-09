# EmailJS Setup Guide for Dwitron Global

This guide explains exactly how to configure EmailJS so:

1. **Admin gets inquiry email** at `info@dwitronglobal.com`
2. **User gets thank-you email** on their submitted email address

---

## 1) What is already implemented in code

Your project is already wired to use EmailJS in:

- `src/components/QuoteFormDialog.tsx`
- `src/pages/Contact.tsx`
- `src/lib/emailjs.ts`
- `src/lib/validateEnv.ts`
- `src/main.tsx`

### Current flow after submit
- Form submitted
- Admin inquiry email sent first
- If user email is provided, thank-you email sent to user
- If thank-you fails, form still counts successful (admin mail already sent)

---

## 2) Required environment variables

Create/update `.env` with these exact keys:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_ADMIN_TEMPLATE_ID=template_admin_xxxxxxx
VITE_EMAILJS_USER_TEMPLATE_ID=template_user_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

> Use `.env.example` as reference.

---

## 3) EmailJS dashboard setup (step-by-step)

Open: https://dashboard.emailjs.com/

### A) Create Email Service
1. Go to **Email Services**
2. Add/connect one service
3. Copy **Service ID**
4. Put it in:
   - `VITE_EMAILJS_SERVICE_ID`

### B) Create Template #1 (Admin Inquiry)
1. Go to **Email Templates** → Create new
2. Name suggestion: `dwitron_admin_inquiry`
3. Set:
   - **To Email**: `info@dwitronglobal.com`
   - **Reply-To**: `{{email}}` (recommended)
4. Subject suggestion:
   ```
   New Inquiry - {{name}} ({{source}})
   ```
5. Use the HTML from:
   - `emailjs-inquiry-template.html`
6. Save and copy template ID into:
   - `VITE_EMAILJS_ADMIN_TEMPLATE_ID`

### C) Create Template #2 (User Thank-You)
1. Create second template
2. Name suggestion: `dwitron_user_thankyou`
3. Set:
   - **To Email**: `{{to_email}}`
   - **From name**: `Dwitron Global`
4. Subject suggestion:
   ```
   Thank you for contacting Dwitron Global, {{name}}
   ```
5. Suggested HTML body:

```html
<!doctype html>
<html>
  <body style="font-family:Arial,sans-serif;background:#f8fafc;padding:20px;color:#0f172a;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:auto;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="background:#0f172a;color:#fff;padding:16px 20px;">
          <h2 style="margin:0;font-size:20px;">Thank you, {{name}}!</h2>
        </td>
      </tr>
      <tr>
        <td style="padding:20px;">
          <p style="margin:0 0 12px 0;">We have received your inquiry successfully.</p>
          <p style="margin:0 0 12px 0;">Our team will contact you shortly.</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
          <p style="margin:0 0 8px 0;"><strong>Your submitted details:</strong></p>
          <p style="margin:0;">Phone: {{phone}}</p>
          <p style="margin:4px 0 0 0;">Email: {{email}}</p>
          <p style="margin:4px 0 0 0;">Product: {{product}}</p>
          <p style="margin:4px 0 0 0;">Source: {{source}}</p>
          <p style="margin:12px 0 0 0;">Message: {{message}}</p>
          <p style="margin:16px 0 0 0;color:#475569;font-size:13px;">Submitted at: {{timestamp}}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
          <p style="margin:0;font-size:13px;color:#334155;">Dwitron Global</p>
          <p style="margin:4px 0 0 0;font-size:13px;color:#334155;">info@dwitronglobal.com</p>
        </td>
      </tr>
    </table>
  </body>
</html>
```

6. Save and copy template ID into:
   - `VITE_EMAILJS_USER_TEMPLATE_ID`

### D) Get Public Key
1. Go to **Account / API Keys**
2. Copy **Public Key**
3. Put in:
   - `VITE_EMAILJS_PUBLIC_KEY`

---

## 4) Variables used by frontend (must match template vars)

The code sends these variables:

- `{{name}}`
- `{{phone}}`
- `{{email}}`
- `{{product}}`
- `{{message}}`
- `{{source}}`
- `{{timestamp}}`
- `{{to_email}}` (used only in user template)

---

## 5) Files you can edit later

- Email send logic: `src/lib/emailjs.ts`
- Env validation: `src/lib/validateEnv.ts`
- Quote modal submit: `src/components/QuoteFormDialog.tsx`
- Contact page submit: `src/pages/Contact.tsx`

---

## 6) Test checklist

- [ ] `.env` has all 4 EmailJS keys
- [ ] Admin template points to `info@dwitronglobal.com`
- [ ] User template points to `{{to_email}}`
- [ ] Submit Quote form with valid user email
  - [ ] Admin email received
  - [ ] User thank-you received
- [ ] Submit Contact form with valid user email
  - [ ] Admin email received
  - [ ] User thank-you received

---

## 7) Common issues

### Admin email not received
- Check admin template `To Email`
- Check template ID in env
- Check EmailJS dashboard logs

### User thank-you not received
- Ensure user provided email in form
- Ensure user template `To Email` is exactly `{{to_email}}`
- Check user template ID in env

### Error: Missing env vars
- Ensure all 4 keys exist
- Restart dev server after `.env` changes

---

## 8) Security notes

Already enabled in code:
- `blockHeadless: true`
- rate limit throttle

Recommended next:
- CAPTCHA if spam appears

---

You are now configured for both admin + user email notifications.
