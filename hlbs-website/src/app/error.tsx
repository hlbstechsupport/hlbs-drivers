"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-offwhite flex items-center justify-center px-4">
            <div className="text-center max-w-md">
                <div className="w-20 h-20 rounded-2xl bg-saffron/10 flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">⚠️</span>
                </div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-3">
                    Something went wrong
                </h2>
                <p className="text-slate mb-8 leading-relaxed">
                    An unexpected error occurred. Please try again or return to the homepage.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                    <button
                        onClick={() => reset()}
                        className="px-6 py-3 bg-navy text-white font-heading font-semibold rounded-xl hover:bg-navy/90 transition-colors"
                    >
                        Try Again
                    </button>
                    <a
                        href="/"
                        className="px-6 py-3 border-2 border-navy/20 text-navy font-heading font-semibold rounded-xl hover:bg-navy/5 transition-colors"
                    >
                        Go Home
                    </a>
                </div>
            </div>
        </div>
    );
}
