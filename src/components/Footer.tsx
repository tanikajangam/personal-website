"use client";

import { montserrat } from "@/fonts";
import "../app/globals.css";
import SocialBar from './SocialBar';
import { useEffect, useState } from 'react';



export default function Footer() {
    // Set in the browser, so the year is right even when the page was built last year
    const [year, setYear] = useState<number | null>(null);
    useEffect(() => setYear(new Date().getFullYear()), []);

    return (
        <div className=" relative w-full">

            <h1 className={`text-5xl mb-2 bold text-center text-[#808082] ${montserrat.className}`}>
                TJ
            </h1>
            <h2 className="text-center text-md text-[#A7AECA]">
                <a
                    href="https://www.netlify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A36BC0] transition"
                >
                    Netlify
                </a>
                {' | '}
                <a
                    href="https://www.buymeacoffee.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A36BC0] transition"
                >
                    Buy me a Coffee
                </a>
                {' | '}
                <a
                    href="https://github.com/tanikajangam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A36BC0] transition"
                >
                    Github
                </a>
            </h2>

            <p className="text-center text-xs text-[#6C6E8C] text-gray-400 my-1">
                Website made by Tanika Jangam | All rights reserved {year}
            </p>

            < SocialBar />
        </div>
    );
}
