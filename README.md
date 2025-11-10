# Account Management App

A modern, sleek profile management application built with React. Features a beautiful white and blue UI design, secure authentication, and comprehensive user management capabilities.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.14-38bdf8)
![React Router](https://img.shields.io/badge/React_Router-6.28.0-ca4245)

## ✨ Features

### 🔐 Authentication & User Management
- **User Registration**: Create new accounts with full profile information
- **Secure Login**: Email and password-based authentication
- **Admin Dashboard**: Comprehensive user management interface
- **Profile Management**: Edit personal information, upload profile pictures and cover photos

### 🎨 Modern UI/UX
- **Sleek Design**: Minimalist white and blue color scheme
- **Responsive Layout**: Fully responsive design for all screen sizes
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Gradient Backgrounds**: Beautiful gradient backgrounds throughout the application

### 💾 Data Management
- **LocalStorage Persistence**: All data is stored locally in the browser
- **Demo Users**: Pre-configured demo accounts for testing
- **Real-time Updates**: Instant updates when editing profiles
- **Data Validation**: Form validation for secure data entry

### 👤 User Features
- **Profile View**: View your complete profile with cover photo and avatar
- **Profile Editing**: Edit name, position, bio, and date of birth
- **Image Upload**: Upload custom profile pictures and cover photos
- **Secure Logout**: Safe logout functionality

### 🔧 Admin Features
- **User List**: View all registered users in a clean table format
- **Edit Users**: Modify user information (name, position, bio)
- **Delete Users**: Remove users from the system
- **User Search**: Easy navigation through user list

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Tirthchoksi22/Chaintech-Network-Assignment.git
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm start
   ```

4. **Open in Browser**:
   The application will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📖 Usage Guide

### Admin Access

**Admin Credentials:**
- **Email**: `tirthchoksi2204@gmail.com`
- **Password**: `admin123`

The admin account has full access to:
- View all registered users
- Edit user information
- Delete user accounts

### Demo User Account

**Demo Credentials:**
- **Email**: `alice@example.com`
- **Password**: `alice123`

### User Registration

1. Navigate to the registration page
2. Fill in all required fields:
   - Full Name
   - Email Address
   - Date of Birth
   - Password (with confirmation)
   - Position (optional)
   - Bio (optional)
3. Click "Register" to create your account
4. You'll be redirected to the login page

### Profile Management

1. Log in with your credentials
2. View your profile on the account management page
3. Click the edit button to modify your profile
4. Upload new profile picture or cover photo
5. Save your changes

## 🛠️ Technology Stack

- **React 18.3.1** - UI library
- **React Router DOM 6.28.0** - Routing and navigation
- **Tailwind CSS 3.4.14** - Utility-first CSS framework
- **LocalStorage API** - Client-side data persistence

## 📁 Project Structure

```
Chaintech-Network-Assignment/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── pages/
│   │   ├── Login.js          # Login page
│   │   ├── Register.js       # Registration page
│   │   ├── AccountManagement.js  # User profile page
│   │   └── AdminPage.js      # Admin dashboard
│   ├── App.js                # Main app component with routing
│   ├── App.css
│   ├── index.js              # Entry point
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Design System

The application uses a cohesive white and blue color scheme:

- **Primary Color**: Blue (`#2563eb`, `#1d4ed8`)
- **Background**: White with blue gradient (`from-blue-50 to-white`)
- **Text**: Dark gray (`#1f2937`, `#374151`)
- **Accents**: Blue shades for buttons and highlights
- **Borders**: Light blue (`#bfdbfe`)

## 🔒 Security Notes

- This application uses LocalStorage for data persistence
- **Important**: This is a demo application. For production use, implement proper backend authentication and data storage
- Passwords are stored in plain text in LocalStorage (not secure for production)

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Tirth Choksi**

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All contributors and users of this project
