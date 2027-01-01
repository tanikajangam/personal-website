"use client";
import Image from 'next/image';
import type { ReactNode } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

function RowLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
    return (
        <a
            href={href}
            aria-label={label}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="w-11 h-11 flex items-center justify-center text-[#7E7F81] hover:text-[#A36BC0] transition"
        >
            {children}
        </a>
    );
}

// The side bar sits in the page margin. Where the margin is too narrow for it, the same links show as a row
// (see .social-bar and .social-row in globals.css).
export default function SocialBar() {
    return (
        <>
        <div className="social-row justify-center gap-4 mt-3 mb-4">
            <RowLink href="https://linkedin.com/in/tanikajangam" label="LinkedIn"><FaLinkedin size={28} /></RowLink>
            <RowLink href="mailto:tanikajangam03@gmail.com" label="Email"><FaEnvelope size={28} /></RowLink>
            <RowLink href="https://github.com/tanikajangam" label="GitHub"><FaGithub size={28} /></RowLink>
        </div>
        <div className="social-bar group absolute -bottom-1 -left-16 flex-row items-start place-items-start space-y-6 ">
            {/* Vertical Line */}
            <div className="relative">
                <Image
                    src="/vertical-line.svg"
                    width={8}  // Increased width
                    height={300}  // Increased height
                    alt="line"
                    className="w-[7px] h-72"
                />
            </div>

            {/* Social Icons */}
            <div className="flex flex-col space-y-6 ml-1.5 relative ">
                <a href="https://linkedin.com/in/tanikajangam" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className="text-[#7E7F81] hover:text-[#A36BC0] transition" size={30} />
                </a>
                <a href="mailto:tanikajangam03@gmail.com">
                    <FaEnvelope className="text-[#7E7F81] hover:text-[#A36BC0] transition" size={30} />
                </a>
                <a href="https://github.com/tanikajangam" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="text-[#7E7F81] hover:text-[#A36BC0] transition" size={30} />
                </a>
            </div>
        </div>
        </>
    );
}
