import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-offwhite flex items-center justify-center px-4">
            <div className="text-center max-w-md">
                <div className="w-20 h-20 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">🔍</span>
                </div>
                <h1 className="text-6xl font-heading font-bold text-navy mb-2">404</h1>
                <h2 className="text-xl font-heading font-bold text-navy mb-3">
                    Page Not Found
                </h2>
                <p className="text-slate mb-8 leading-relaxed">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center px-8 py-4 bg-navy text-white font-heading font-bold rounded-xl hover:bg-navy/90 transition-colors"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
