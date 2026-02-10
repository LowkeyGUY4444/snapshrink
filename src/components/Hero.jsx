import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { UploadCloud, ArrowRight, Download, Loader2, CheckCircle2, Zap, ShieldCheck, CheckCircle, Settings, RefreshCw } from 'lucide-react';

export default function Hero() {
    const [isCompressing, setIsCompressing] = useState(false);
    const [originalFile, setOriginalFile] = useState(null);
    const [compressedFile, setCompressedFile] = useState(null);
    const [targetSizeKB, setTargetSizeKB] = useState(500);

    // Phase 1: User selects the file
    const onFileSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            setOriginalFile(file);
            setCompressedFile(null); // Reset if they are picking a new one
        }
    };

    // Phase 2: User clicks "Compress Now" after setting the KB
    const handleCompression = async () => {
        if (!originalFile) return;

        setIsCompressing(true);
        const targetSizeMB = targetSizeKB / 1024; // Convert KB to MB

        const options = {
            maxSizeMB: targetSizeMB, // Target size in MB
            maxWidthOrHeight: 1920,  // Max resolution
            useWebWorker: true,      // Performance boost
        };

        try {
            const compressed = await imageCompression(originalFile, options);
            setCompressedFile(compressed);
        } catch (error) {
            console.error("Compression failed:", error);
        } finally {
            setIsCompressing(false);
        }
    };

    const downloadImage = () => {
        if (!compressedFile) return;
        const url = URL.createObjectURL(compressedFile);
        const link = document.createElement('a');
        link.href = url;
        link.download = `snapshrink_${originalFile.name}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="min-h-[700px] w-full bg-gradient-to-b from-[#EFF6FF] to-white flex flex-col items-center pt-20 pb-16 px-4 font-sans">
            <h1 className="text-[40px] md:text-[64px] font-extrabold text-[#1E293B] text-center leading-[1.1] max-w-4xl">
                Compress Images Intelligently
            </h1>
            <p className="text-[18px] md:text-[20px] text-slate-500 text-center mt-6 mb-12 max-w-2xl">
                Reduce file size by up to 80% without losing quality. fast, secure, and free.
            </p>

            {/* Upload Card */}
            <div className="w-full max-w-[800px] bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-8 mb-12">

                {/* Step-by-Step UI Logic */}
                <div className="w-full border-2 border-dashed border-[#CBD5E1] rounded-2xl flex flex-col items-center justify-center py-12 group hover:border-[#2563EB] transition-colors relative">

                    <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                        {isCompressing ? <Loader2 size={40} className="text-[#2563EB] animate-spin" /> :
                            compressedFile ? <CheckCircle2 size={40} className="text-green-500" /> :
                                <UploadCloud size={40} className="text-[#2563EB]" />}
                    </div>

                    {/* 1. INITIAL STATE: No photo selected */}
                    {!originalFile && (
                        <>
                            <h3 className="text-[28px] font-bold text-[#1E293B] mb-2">Drag & drop your files here</h3>
                            <p className="text-[14px] text-slate-400 mb-8 text-center">Supported formats: JPG, PNG, WEBP</p>
                            <input type="file" id="upload-input" className="hidden" accept="image/*" onChange={onFileSelect} />
                            <label htmlFor="upload-input" className="bg-[#2563EB] text-white px-10 py-4 rounded-xl font-bold text-[18px] flex items-center gap-3 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 cursor-pointer">
                                Select Images <ArrowRight size={20} />
                            </label>
                        </>
                    )}

                    {/* 2. SECOND STATE: Photo selected, show Target Size Window */}
                    {originalFile && !compressedFile && !isCompressing && (
                        <div className="w-full max-w-md px-8 animate-in fade-in zoom-in duration-300">
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-slate-600 font-bold flex items-center gap-2">
                                        <Settings size={18} /> Target Size
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            value={targetSizeKB}
                                            onChange={(e) => setTargetSizeKB(e.target.value)}
                                            className="w-20 p-2 border rounded-lg text-primary font-bold text-center"
                                        />
                                        <span className="text-slate-400">KB</span>
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400 text-center italic">Original: {(originalFile.size / 1024).toFixed(1)} KB</p>
                            </div>
                            <button onClick={handleCompression} className="w-full bg-[#2563EB] text-white py-4 rounded-xl font-bold text-[18px] flex items-center justify-center gap-3 shadow-lg">
                                Compress Now <RefreshCw size={20} />
                            </button>
                            <button onClick={() => setOriginalFile(null)} className="w-full mt-4 text-slate-400 text-sm underline">Cancel</button>
                        </div>
                    )}

                    {/* 3. FINAL STATE: Compression done */}
                    {compressedFile && (
                        <div className="flex flex-col items-center">
                            <h3 className="text-[24px] font-bold text-[#1E293B] mb-2">Image Compressed!</h3>
                            <p className="text-slate-400 mb-8">Saved approx. {((originalFile.size - compressedFile.size) / 1024).toFixed(1)} KB</p>
                            <button onClick={downloadImage} className="bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-[18px] flex items-center gap-3 shadow-lg">
                                Download Now <Download size={20} />
                            </button>
                            <button onClick={() => setOriginalFile(null)} className="mt-4 text-slate-400 text-sm underline">Upload another</button>
                        </div>
                    )}
                </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-10 md:gap-16">
                <div className="flex items-center gap-2 text-slate-500 font-medium"><Zap size={22} className="text-[#2563EB]" /><span>Lightning Fast</span></div>
                <div className="flex items-center gap-2 text-slate-500 font-medium"><ShieldCheck size={22} className="text-[#2563EB]" /><span>Secure Encryption</span></div>
                <div className="flex items-center gap-2 text-slate-500 font-medium"><CheckCircle size={22} className="text-[#2563EB]" /><span>High Quality</span></div>
            </div>
        </section>
    );
}