"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import LoadingScreen from "@/components/LoadingScreen";

// The page is always rendered, under the loading screen, so search engines and link previews can read it.
export default function LayoutWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        setLoading(true);

        // Ensure the loading animation shows for at least 2.4 seconds
        const timeout = setTimeout(() => setLoading(false), 2400);
        return () => clearTimeout(timeout);
    }, [pathname]);

    return (
        <>
            <LoadingScreen loading={loading} />
            {/* A new key when loading ends starts the page's entrance animations then, not under the loading screen */}
            <div key={loading ? 'loading' : 'ready'}>{children}</div>
        </>
    );
}
