# Contact Form Email Setup Instructions

Your portfolio's contact form is now integrated with **EmailJS**, a service that allows you to send emails directly from JavaScript without needing a backend server.

## 📧 What is EmailJS?

EmailJS is a free email service for static websites that lets you send emails from your frontend code. It's perfect for portfolio contact forms.

## 🚀 Setup Steps

### 1. Create an EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up for a free account
3. You'll get a **Public Key** (also called User ID)

### 2. Add Email Service
1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Connect your email account
5. You'll get a **Service ID**

### 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Design your email template using these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Email message
   - `{{to_email}}` - Your email (optional, for replies)
4. Save the template and note the **Template ID**

### 4. Update Your Code

#### In `index.html`:
Find this line (around line 650):
```html
emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
```
Replace `YOUR_PUBLIC_KEY` with your actual EmailJS public key.

#### In `js/main.js`:
Find this section (around line 118):
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
```
Replace:
- `YOUR_SERVICE_ID` with your EmailJS Service ID
- `YOUR_TEMPLATE_ID` with your EmailJS Template ID

### 5. Test Your Form
1. Open your portfolio in a browser
2. Fill out the contact form
3. Click "Send Message"
4. Check your email inbox for the message!

## 🔒 Security Notes

- EmailJS is safe to use in frontend code
- Your public key is meant to be public
- Service ID and Template ID are also safe to expose
- EmailJS handles spam protection and rate limiting

## 💡 Alternative Solutions

If you prefer other options:

### Option 1: Formspree
- Free form backend service
- Just change form action to Formspree URL
- No JavaScript needed

### Option 2: Netlify Forms
- If hosting on Netlify
- Automatic form handling
- Free tier available

### Option 3: Simple Mailto Link
- Most basic option
- Opens user's email client
- No backend required

## 🆘 Troubleshooting

### Form not sending?
1. Check browser console for errors
2. Verify all IDs are correct
3. Make sure EmailJS SDK is loaded
4. Check if your template variables match the code

### Still having issues?
- Check EmailJS dashboard for failed requests
- Verify your email service is connected
- Make sure your template is published

## 📝 Example Configuration

```javascript
// In index.html
emailjs.init("abc123xyz"); // Your actual public key

// In js/main.js
emailjs.send('service_abc123', 'template_xyz789', formData)
```

## ✅ Done!

Your contact form should now send real emails to your inbox. Test it thoroughly and enjoy your fully functional portfolio!

---

**Need help?** Check the [EmailJS Documentation](https://www.emailjs.com/docs/) or contact their support.