# Meet with Matt Rife - VIP Meet & Greet Website

## Overview
A modern, mobile-friendly website for booking VIP meet and greet experiences with Matt Rife. The platform features multiple package tiers, secure booking forms, and direct Telegram integration for payment processing.

## Features

### 🎯 Core Features
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **VIP Package Tiers**: Standard, Premium, Deluxe, Platinum, and Elite options
- **Booking System**: Easy-to-use form with date and location (USA) selection
- **Payment Processing**: Automated payment codes unique to each package
- **Contact Form**: Direct communication with event team
- **Security**: CAPTCHA verification and honeypot protection against spam

### 📦 VIP Package Details

**Standard - $360** (Code: SSV124)
- Private time with Matt (short duration)
- One-on-one photo opportunity
- Autograph included
- Digital photos

**Premium - $540** (Code: PPV236)
- Hotel suite private meet & greet
- Just you and Matt in private setting
- Personal photos and autographs
- Coffee, chat & activities
- Extended personal interaction

**Deluxe - $720** (Code: DDV674)
- Upscale boutique hotel meeting
- Premium private suite access
- Extended personal time
- Premium refreshments
- Professional photos & autographs

**Platinum - $1,080** (Code: PPV125)
- Luxury resort or private villa
- Ocean view suites & rooftop lounge
- Dedicated personal host
- Premium refreshments & dining
- Longer exclusive session
- Luxury gift bag included

**Elite - $1,800** (Code: EEV763)
- Multi-day exclusive experience
- Premium venue & ultimate luxury setting
- Full day(s) with Matt Rife
- VIP treatment throughout
- All premium amenities included
- Exclusive gift package
- Private transportation option

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Design**: Modern, gradient-based UI with custom branding
- **Security**: Client-side CAPTCHA simulation and honeypot fields
- **Integration**: Telegram direct messaging for payment coordination

## File Structure
```
.
├── index.html          # Main booking page
├── contact.html        # Contact form page
├── styles.css          # All styling and responsive design
├── script.js           # Form handling and interactivity
├── package.json        # Project metadata
└── README.md           # This file
```

## Usage

### For Users
1. Browse the available VIP packages on the home page
2. Click "Book Now" on your desired package
3. Fill out the registration form with your details
4. Verify you're not a robot
5. Submit the form
6. Receive a confirmation with your unique payment code
7. Copy the code and send to the event manager on Telegram: [@MeetwithMattrife](https://t.me/MeetwithMattrife)

### For Developers

#### Local Setup
```bash
# No build process required - just serve the files
# Using Python 3:
python -m http.server 8000

# Or using Node.js http-server:
npx http-server
```

#### Backend Integration
The forms currently use client-side processing. For production, integrate with a backend:

1. **Booking Form Endpoint**: `/api/submit-booking`
   - Method: POST
   - Body: { package, name, email, phone, date, state, message }
   - Response: Confirmation with payment code

2. **Contact Form Endpoint**: `/api/submit-contact`
   - Method: POST
   - Body: { name, email, phone, subject, message }
   - Response: Confirmation

#### Email Integration
Add email service (SendGrid, AWS SES, etc.) to:
- Send confirmation emails with payment codes
- Forward contact form submissions to event team
- Send payment reminders

#### Database
Store the following data:
- Booking registrations
- Contact inquiries
- Payment codes and status
- User information (encrypted)

## Security Features

### Spam Protection
1. **Honeypot Fields**: Hidden form fields that catch bot submissions
2. **CAPTCHA**: Simple checkbox verification (can be upgraded to reCAPTCHA)
3. **Input Validation**: Client and server-side validation
4. **Rate Limiting**: Recommended on backend to prevent abuse

### Data Protection
- HTTPS only (must be enforced on server)
- Secure form submission
- No sensitive data stored in cookies
- User information encrypted in database
- GDPR compliant data handling

## Mobile Optimization
- Responsive grid layouts
- Touch-friendly buttons and forms
- Mobile menu with hamburger navigation
- Optimized font sizes for readability
- Smooth scrolling and transitions
- Proper viewport settings

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Updating Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #ff6b35;      /* Orange accent */
    --secondary-color: #004e89;    /* Deep blue */
    --accent-color: #f7931e;       /* Gold */
    /* ... other colors ... */
}
```

### Modifying Package Information
Update `packageData` in `script.js`:
```javascript
const packageData = {
    'Standard': { price: 360, code: 'SSV124' },
    // ... other packages ...
};
```

### Telegram Channel
Update the Telegram link in `index.html` and `contact.html`:
```html
<a href="https://t.me/MeetwithMattrife" target="_blank">
```

## Deployment

### Static Hosting (Vercel, Netlify)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Enable HTTPS
4. Configure custom domain

### Traditional Server
1. Upload files to web server
2. Ensure HTTPS is enabled
3. Configure DNS
4. Set up email service

## Performance Optimization
- Minify CSS and JavaScript for production
- Optimize images
- Enable gzip compression
- Use CDN for Font Awesome icons
- Lazy load images if more are added

## Future Enhancements
- Integration with payment processors (Stripe, PayPal)
- Calendar availability system
- Email reminders
- SMS notifications
- Photo gallery
- Testimonials section
- Video content
- Multi-language support
- Admin dashboard for event management

## Support & Contact
- **Telegram**: [@MeetwithMattrife](https://t.me/MeetwithMattrife)
- **Response Time**: 24-48 hours

## License
All rights reserved © 2024 Meet with Matt Rife

## Contributing
For issues or suggestions, contact the event team via Telegram.