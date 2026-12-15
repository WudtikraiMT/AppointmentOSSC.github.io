# MOPH Queue System Clone

A complete, functional clone/template of the Thai Ministry of Public Health (MOPH) Queue System (https://wwwnko2.moph.go.th/queue-system/) built with vanilla HTML, CSS, and JavaScript.

## 🏗️ Project Structure

```
moph-queue-clone/
├── index.html              # Home page
├── pages/
│   ├── booking.html        # Multi-step booking flow
│   ├── manage.html         # Cancel/Reschedule/Print tickets
│   ├── survey.html         # Satisfaction survey
│   ├── login.html          # Staff login
│   ├── faq.html            # FAQ with search/filter
│   ├── contact.html        # Contact form
│   ├── privacy.html        # Privacy policy
│   └── manual.html         # User manual with PDF download
├── css/
│   ├── main.css            # Core design system
│   ├── home.css            # Home page styles
│   ├── booking.css         # Booking page styles
│   ├── manage.css          # Manage page styles
│   ├── survey.css          # Survey page styles
│   ├── login.css           # Login page styles
│   ├── faq.css             # FAQ page styles
│   ├── contact.css         # Contact page styles
│   ├── legal.css           # Legal pages (privacy, terms)
│   └── manual.css          # Manual page styles
├── js/
│   ├── i18n.js             # Thai/English internationalization
│   ├── main.js             # Core utilities (Toast, Modal, Validator, MockData)
│   ├── home.js             # Home page interactions
│   ├── booking.js          # Booking form logic
│   ├── manage.js           # Manage booking logic
│   ├── survey.js           # Survey form logic
│   ├── login.js            # Login authentication
│   ├── faq.js              # FAQ search/filter
│   ├── contact.js          # Contact form logic
│   └── manual.js           # Manual TOC & PDF generation
└── assets/
    ├── logo-moph.svg       # MOPH logo
    └── favicon.svg         # Favicon
```

## ✨ Features

### Core Functionality
- **Multi-step Booking Flow** (4 steps): Select Service → Date/Time → Details → Confirm
- **Booking Management**: Search by ID + Reference Code → Cancel/Reschedule/Print
- **Satisfaction Survey**: 5 rating categories + comments
- **Staff Login**: Demo authentication with remember me
- **FAQ System**: Category filter + real-time search
- **Contact Form**: Validation + character count
- **Privacy Policy**: Full PDPA-compliant content
- **User Manual**: Step-by-step guide with PDF download

### Technical Features
- **Bilingual (Thai/English)**: Complete i18n with localStorage persistence
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Accessibility**: WCAG 2.1 AA compliant (ARIA, semantic HTML, focus management)
- **Design System**: CSS custom properties, consistent spacing/typography/colors
- **Mock Data Layer**: Simulates backend with localStorage persistence
- **Print Support**: Printable queue tickets with proper formatting
- **PDF Generation**: Manual downloads via print-to-PDF
- **Toast Notifications**: Success/error/warning/info messages
- **Modal System**: Confirmation dialogs, alerts, success modals
- **Form Validation**: Real-time validation with Thai ID card checksum

### MOPH-Specific Details
- Accurate service categories (Hospitals, Medical 8/3 fields, Advertising, IVF, Health Business)
- Realistic organization names (Siriraj, Chulalongkorn, Ramathibodi, etc.)
- Thai Buddhist calendar date formatting
- Thai ID card validation (13-digit checksum)
- Thai phone number formatting
- MOPH blue/gold color scheme
- Official terminology and rules

## 🚀 Getting Started

### Option 1: Direct File Open
Simply open `index.html` in any modern browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```
Then open http://localhost:8000

## 🎨 Customization

### Colors (CSS Variables in `main.css`)
```css
:root {
  --color-primary: #1e4d8c;      /* MOPH Blue */
  --color-secondary: #4caf50;    /* Success Green */
  --color-accent: #ff9800;       /* Warning Orange */
  --color-danger: #e53935;       /* Error Red */
}
```

### Adding Languages
1. Add new language object to `i18n.translations` in `js/i18n.js`
2. Add language button in HTML headers
3. Update `lang-switcher` logic

### Modifying Mock Data
Edit `MockData` in `js/main.js`:
- `categories`: Service categories
- `organizations`: Organizations per category
- `serviceTypes`: Service types per category
- `generateTimeSlots()`: Time slot logic

## 📱 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## ♿ Accessibility Checklist
- [x] Semantic HTML5 elements
- [x] ARIA labels and roles
- [x] Focus indicators
- [x] Keyboard navigation
- [x] Color contrast (WCAG AA)
- [x] Reduced motion support
- [x] High contrast mode support
- [x] Screen reader compatible
- [x] Language declaration

## 📄 License
This is a template/clone for educational and development purposes. The original MOPH Queue System belongs to the Ministry of Public Health, Thailand.

## 🔧 Development Notes

### Key Design Decisions
1. **No Build Step**: Pure vanilla JS/CSS for maximum portability
2. **localStorage for Demo Data**: Persists across page reloads
3. **CSS Custom Properties**: Easy theming and maintenance
4. **Event Delegation**: Efficient event handling
5. **Modular JS**: Each page has its own script file

### Extending for Production
To make this production-ready:
1. Replace `MockData` with real API calls
2. Add backend authentication (JWT/OAuth)
3. Implement server-side validation
4. Add database for bookings/surveys/contacts
5. Set up proper logging and monitoring
6. Add rate limiting and CSRF protection
7. Implement proper session management
8. Add automated tests (Playwright/Cypress)

## 📞 Support
For questions about this template, refer to the code comments and structure. The system is designed to be self-documenting through clear naming conventions and organized file structure.