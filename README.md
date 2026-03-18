# Offer Lifetime - React + Vite Application

Complete conversion of the HTML/CSS/JS Firebase project to modern React + Vite.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Firebase project (already configured)

### Installation Steps

1. **Navigate to project directory:**
```bash
cd "c:/Users/dell/Desktop/windsurf/CascadeProjects/Complete Project/Offer Lifetime React"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Setup environment variables:**
```bash
# Copy .env.example to .env.local
copy .env.example .env.local

# Edit .env.local with your Firebase credentials (already pre-filled)
```

4. **Copy images folder:**
```bash
# Copy the images folder from the original project to public/images/
xcopy "..\Offer Lifetime\images" "public\images\" /E /I /Y
```

5. **Start development server:**
```bash
npm run dev
```

6. **Open browser:**
```
http://localhost:3000
```

## 📁 Project Structure

```
offer-lifetime-react/
├── public/
│   └── images/              # All images from original project
├── src/
│   ├── components/          # Reusable React components
│   │   ├── common/         # Header, Footer, Marquee, etc.
│   │   ├── home/           # Home page sections
│   │   ├── admin/          # Admin dashboard components
│   │   ├── user/           # User dashboard components
│   │   └── auth/           # Authentication components
│   ├── config/             # Firebase configuration
│   ├── context/            # React Context (Auth, Admin)
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Page components
│   ├── services/           # Firebase services
│   ├── styles/             # CSS files (from original project)
│   ├── utils/              # Utility functions
│   ├── App.jsx             # Main App component
│   └── main.jsx            # Entry point
├── .env.example            # Environment variables template
├── .env.local              # Your environment variables (git-ignored)
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🔥 Firebase Configuration

All Firebase credentials are stored in `.env.local`:
- Authentication
- Firestore Database
- Storage
- Admin UID

## 🛣️ Routes

### Public Routes:
- `/` - Home page
- `/register` - User registration
- `/login` - User login
- `/token/:id` - Token download page
- `/admin/login` - Admin login

### Protected Routes (User):
- `/dashboard` - User dashboard

### Protected Routes (Admin):
- `/admin/dashboard` - Admin dashboard
- `/admin/dashboard/users` - User management
- `/admin/dashboard/tokens` - VIP tokens
- `/admin/dashboard/draws` - Prize draws
- `/admin/dashboard/winners` - Winners
- `/admin/dashboard/payments` - Payments
- `/admin/dashboard/inquiries` - Inquiries
- `/admin/dashboard/settings` - Settings

## 📦 NPM Packages

### Core Dependencies:
- **react** (^18.2.0) - UI library
- **react-dom** (^18.2.0) - React DOM rendering
- **react-router-dom** (^6.21.0) - Routing
- **firebase** (^10.7.1) - Backend services
- **qrcode** (^1.5.3) - QR code generation
- **jspdf** (^2.5.1) - PDF generation
- **lucide-react** (^0.294.0) - Icons

### Dev Dependencies:
- **vite** (^5.0.8) - Build tool
- **@vitejs/plugin-react** (^4.2.1) - React support
- **eslint** - Code linting

## 🎨 Styling

All original CSS has been preserved:
- `styles.css` - Main styles (~2200 lines)
- `admin-styles.css` - Admin panel styles
- Exact same class names and styling
- Fully responsive design maintained

## ✨ Features

### All Original Features Maintained:
✅ User registration with approval system
✅ Admin dashboard with all sections
✅ VIP token generation with QR codes
✅ Real-time statistics
✅ Prize draw management
✅ Winner selection with army fund donation
✅ Payment tracking
✅ Contact form
✅ User profile management
✅ Token download and sharing
✅ Certificate generation
✅ Mobile responsive design

## 🔐 Authentication

### User Authentication:
- Email/password registration
- Login with validation
- Profile management
- Approval system (pending → approved)

### Admin Authentication:
- Secure admin login
- Role-based access control
- UID verification

## 📊 Firestore Collections

Same structure as original:
- `admins` - Admin users
- `users` - Regular users
- `vipTokens` - Issued tokens
- `tokenImages` - Generated images
- `tokenDownloadLinks` - Shareable links
- `prizeDraws` - Prize information
- `winners` - Selected winners
- `payments` - Payment records
- `inquiries` - Contact submissions
- `settings` - Configuration

## 🛠️ Development

### Available Scripts:

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Code Quality:
- ESLint configured
- React best practices
- Functional components with hooks
- Proper error handling
- Clean, commented code

## 🚢 Deployment

### Build for production:
```bash
npm run build
```

Output will be in `dist/` folder.

### Deploy to hosting:
1. Firebase Hosting
2. Netlify
3. Vercel
4. Hostinger (current hosting)

## 🔄 Migration from Original

### What Changed:
- HTML → React JSX
- Vanilla JS → React hooks
- Multiple HTML files → Single Page Application (SPA)
- Direct Firebase calls → Service layer
- Inline scripts → Modular components

### What Stayed Same:
- Exact UI/UX
- All CSS styling
- Firebase configuration
- All features and functionality
- User flows
- Admin capabilities

## 📝 Environment Variables

Required in `.env.local`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_ADMIN_UID=your_admin_uid
VITE_ADMIN_EMAIL=admin@offerlifeline.com
```

## 🐛 Troubleshooting

### Common Issues:

1. **Firebase not initialized:**
   - Check `.env.local` exists
   - Verify all Firebase credentials

2. **Images not loading:**
   - Ensure images folder copied to `public/images/`
   - Check image paths in components

3. **Build errors:**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

4. **Port already in use:**
   - Change port in `vite.config.js`
   - Or kill process using port 3000

## 📞 Support

For issues or questions:
- Email: support@offerlifetime.com
- WhatsApp: +91 8818001860

## 📄 License

Proprietary - Offer Lifetime Platform

---

**Built with ❤️ using React + Vite**
