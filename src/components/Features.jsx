import React from 'react';
import { UploadCloud, Sparkles, Download } from 'lucide-react';

export default function Features() {
    const steps = [
        {
            id: 1,
            icon: <UploadCloud size={24} />,
            title: "Upload Images",
            desc: "Drag and drop your images or select them from your device. We support bulk uploading for efficiency."
        },
        {
            id: 2,
            icon: <Sparkles size={24} />,
            title: "Magic Compression",
            desc: "Our AI-driven algorithm analyzes and reduces file size while maintaining the visual quality you expect."
        },
        {
            id: 3,
            icon: <Download size={24} />,
            title: "Download Results",
            desc: "Download your optimized images individually or as a ZIP file. Save space and boost website speed."
        }
    ];

    return (
        <section className="py-24 px-12 max-w-[1440px] mx-auto bg-white font-sans">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-extrabold text-[#1E293B] mb-4">How it Works</h2>
                <p className="text-slate-500 text-lg">Simple steps to get your images optimized.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step) => (
                    <div
                        key={step.id}
                        className="group p-10 bg-[#F8FAFC] md:bg-white rounded-[32px] border border-slate-50 md:shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-default"
                    >
                        {/* Icon Container: In your design, the "Magic" one is blue. 
                Let's make them all flip to blue on hover. */}
                        <div className="w-14 h-14 bg-[#EFF6FF] text-[#2563EB] rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#2563EB] group-hover:text-white transition-all duration-300">
                            {step.icon}
                        </div>

                        <h4 className="text-[22px] font-bold text-[#1E293B] mb-4">
                            {step.title}
                        </h4>

                        <p className="text-slate-500 leading-relaxed text-[15px]">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}