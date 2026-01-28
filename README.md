# LMS - Learning Management System

A modern, full-stack Learning Management System built with Next.js 16, TypeScript, and MongoDB. This platform offers a seamless experience for students to access courses, track progress, and manage their profiles.

## 🚀 Features

### **User Experience**
-   **Modern Dashboard**: A personalized hub showing active courses, progress, and recommended resources.
-   **Course Player**: Interactive video player with module navigation, utilizing `react-player` for YouTube integration.
-   **Resource Library**: Access to supplementary learning materials and downloads.
-   **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.

### **Authentication & Security**
-   **Secure Auth**: Powered by NextAuth.js with Credentials provider.
-   **Profile Management**: Update personal details, bio, and avatar settings.
-   **Security Controls**: Toggle Two-Factor Authentication (UI) and manage session security.
-   **Password Hashing**: Secure password storage using `bcryptjs`.

### **Technical Highlights**
-   **Server Actions & API Routes**: Hybrid approach for efficient data fetching and mutation.
-   **Database**: Robust data modeling with MongoDB and Mongoose.
-   **Type Safety**: End-to-end type safety with TypeScript.
-   **UI Components**: Built with Tailwind CSS and Shadcn UI for a premium look and feel.

## 🏗️ Architecture

The project follows a modular architecture using the **Next.js App Router**:

-   **Frontend**: React Server Components (RSC) for performance, with Client Components for interactivity.
-   **Styling**: Tailwind CSS for utility-first styling, enhanced with Framer Motion for animations.
-   **Backend**: Next.js API Routes (`src/app/api`) handle server-side logic and database interactions.
-   **Database**: MongoDB is used as the primary data store, connected via Mongoose schemas.

## 📂 File Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/                # API Routes (auth, user, register)
│   ├── course/[id]/        # Dynamic course player pages
│   ├── dashboard/          # Protected user dashboard routes
│   │   ├── courses/        # My Courses view
│   │   ├── resources/      # Resources library
│   │   └── settings/       # User settings & profile
│   ├── login/              # Authentication pages
│   └── page.tsx            # Landing page
├── components/             # Reusable React components
│   ├── course/             # Course cards and player components
│   ├── dashboard/          # Dashboard widgets and client logic
│   ├── layout/             # Header, Sidebar, and shell layouts
│   └── ui/                 # Shadcn UI primitives (Buttons, Cards, etc.)
├── lib/                    # Core utilities
│   ├── auth.ts             # NextAuth configuration
│   ├── db.ts               # MongoDB connection helper
│   └── utils.ts            # UI helper functions
├── models/                 # Mongoose Data Models
│   ├── Course.ts           # Course schema & validation
│   ├── Resource.ts         # Resource schema
│   └── User.ts             # User schema with settings
├── types/                  # TypeScript type definitions
└── middleware.ts           # Route protection middleware
```

## 🛠️ Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Mayur-bhargavaa/LMS.git
    cd LMS
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    NEXTAUTH_SECRET=your_nextauth_secret
    NEXTAUTH_URL=http://localhost:3000
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  **Build for production**
    ```bash
    npm run build
    npm start
    ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
