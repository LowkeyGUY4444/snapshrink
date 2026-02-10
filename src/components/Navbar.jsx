import React from 'react';
import { Github } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar({ onScrollToHero, onScrollToFeatures }) {
    return (
        <header className="w-full h-[80px] bg-white border-b border-gray-100 flex items-center justify-between px-12 font-sans sticky top-0 z-50">
            {/* Logo Section */}
            <div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={onScrollToHero}
            >
                <img
                    src={logo}
                    alt="SnapShrink Logo"
                    className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-[24px] font-extrabold text-black tracking-tight">
                    SnapShrink
                </span>
            </div>

            {/* Navigation Links */}
            <nav className="flex items-center gap-10">
                <div className="hidden md:flex gap-8 text-[16px] font-medium text-gray-500">
                    <button
                        onClick={onScrollToFeatures}
                        className="hover:text-[#2563EB] transition font-medium"
                    >
                        How it Works
                    </button>
                    <a href="#privacy" className="hover:text-[#2563EB] transition">Privacy</a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:text-[#2563EB] transition"
                    >
                        <Github size={18} />
                        GitHub
                    </a>
                </div>

                {/* Main Action Button */}
                <button
                    onClick={onScrollToHero}
                    className="bg-[#2563EB] text-white px-6 py-2 rounded-lg font-semibold text-[16px] hover:bg-blue-700 transition shadow-md shadow-blue-100 active:scale-95"
                >
                    Get Started
                </button>
            </nav>
        </header>
    );
}