import './globals.css';
import Navbar from '@/components/Navbar';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
    title: 'SponsorSync - Premium Sponsorship Management',
    description: 'Manage your sports sponsorships with style and efficiency.',
    icons: {
        icon: '/favicon.ico', // We can add an actual favicon later
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-neutral-50 text-neutral-900 antialiased selection:bg-accent-200 selection:text-accent-900">
                <ToastProvider>
                    <AuthProvider>
                        <div className="min-h-screen flex flex-col relative overflow-x-hidden">
                            {/* Global Background Elements */}
                            <div className="fixed inset-0 bg-fixed pointer-events-none z-0">
                                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-200/20 rounded-full blur-3xl mix-blend-multiply filter opacity-70 animate-blob"></div>
                                <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent-200/20 rounded-full blur-3xl mix-blend-multiply filter opacity-70 animate-blob animation-delay-2000"></div>
                                <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-sky-200/20 rounded-full blur-3xl mix-blend-multiply filter opacity-70 animate-blob animation-delay-4000"></div>
                            </div>

                            {/* Content */}
                            <Navbar />
                            <main className="flex-grow z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                {children}
                            </main>

                            <footer className="z-10 bg-white/50 backdrop-blur border-t border-neutral-200 py-6 text-center text-sm text-neutral-500">
                                <div className="max-w-7xl mx-auto px-4">
                                    <p>&copy; {new Date().getFullYear()} SponsorSync. All rights reserved.</p>
                                </div>
                            </footer>
                        </div>
                    </AuthProvider>
                </ToastProvider>
            </body>
        </html>
    );
}
