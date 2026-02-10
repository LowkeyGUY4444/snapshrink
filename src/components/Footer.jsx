import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-[#0F172A] text-white py-16 px-12 font-sans">
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Logo and Description */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 text-[20px] font-bold mb-6">
                            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
                                <span className="text-sm">📄</span>
                            </div>
                            SnapShrink
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            We make the internet faster by providing the best image compression technology for everyone. Completely free and secure.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-200">Product</h5>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-white transition">Features</a></li>
                            <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                            <li><a href="#" className="hover:text-white transition">API</a></li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-200">Company</h5>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-white transition">About</a></li>
                            <li><a href="#" className="hover:text-white transition">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition">Careers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-200">Legal</h5>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                            <li><a href="#" className="hover:text-white transition">Terms</a></li>
                            <li><a href="#" className="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © 2026 SnapShrink Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-slate-400 text-sm">
                        <a href="#" className="hover:text-white">Twitter</a>
                        <a href="#" className="hover:text-white">GitHub</a>
                        <a href="#" className="hover:text-white">Discord</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}