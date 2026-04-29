// components/ContractApprovalWidget.js
'use client';

import { Settings, Target, Bot } from 'lucide-react';
import { useState } from 'react';

// A simple semicircular SVG gauge component
const CustomGauge = ({ value = 15368, max = 20000, valuePercentage = 76 }) => {
    // SVG calculation parameters
    const size = 300; // Total width
    const strokeWidth = 25;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - strokeWidth;

    // Circumference of the full circle
    const circumference = 2 * Math.PI * r;

    // We only show half of the circle (180 degrees)
    const offset = circumference / 2;

    // Calculate how much of the stroke is visible (76% of 180 degrees)
    const arcVisible = (circumference / 2) * (valuePercentage / 100);

    return (
        <div className="relative flex items-center justify-center p-6">
            <svg width={size} height={size / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + 30}`} className="block">
                {/* Define a mask to simulate the "striped" portion on the right */}
                <defs>
                    <pattern id="gaugeStripes" patternUnits="userSpaceOnUse" width="15" height="15" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="15" strokeWidth="10" className="stroke-white" />
                    </pattern>
                    <mask id="gaugeStripesMask">
                        <rect width="100%" height="100%" fill="black" />
                        {/* The right side (50%-100%) will show the striped pattern */}
                        <rect x={cx} width={cx} height="100%" fill="url(#gaugeStripes)" />
                    </mask>
                </defs>

                {/* 1. Full Gray Background Arc */}
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    className="stroke-slate-100"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset} // Show only the bottom half
                    transform={`rotate(180 ${cx} ${cy})`}
                />

                {/* 2. Progress Arc (Black/Solid) */}
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    className="stroke-black"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    // The offset controls the filling from the left (9 o'clock)
                    strokeDashoffset={offset + (offset - arcVisible)}
                    transform={`rotate(180 ${cx} ${cy})`}
                />

                {/* 3. The striped area mask (The hashed section from your image) */}
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    className="stroke-black opacity-20"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset} // Start at the middle (12 o'clock)
                    mask="url(#gaugeStripesMask)"
                    transform={`rotate(180 ${cx} ${cy})`}
                />

                {/* 4. Small Pointer (Simulating the green triangle/purple dot in your image) */}
                {/* Pointing to the top-middle (12 o'clock) */}
                <polygon points={`${cx},${cy - r - 10} ${cx - 6},${cy - r + 8} ${cx + 6},${cy - r + 8}`} className="fill-black" />

            </svg>

            {/* 5. Center Value Text (Black and White Theme) */}
            <div className="absolute top-1/2 left-0 right-0 text-center translate-y-[20%]">
                <p className="text-7xl font-bold text-black">{value.toLocaleString()}$</p>
            </div>
        </div>
    );
};

export const ContractApprovalWidget = () => {
    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-semibold text-black">Contract Approvals</h2>
                </div>
                <div className="flex gap-4">
                    <button className="p-3 bg-slate-100 rounded-full text-slate-700 hover:bg-slate-200">
                        <Target className="w-6 h-6" />
                    </button>
                    <button className="p-3 bg-black rounded-full text-white">
                        <Bot className="w-6 h-6" />
                    </button>
                </div>
            </header>

            {/* This holds the SVG gauge component */}
            <CustomGauge />

            <footer className="flex justify-between items-center mt-10 p-5 bg-slate-100 rounded-3xl">
                <div>
                    <p className="text-5xl font-bold text-black">14%</p>
                    <p className="text-xl text-slate-600">Approval Rate (Q4)</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-slate-200 text-lg font-medium">
                    Target: 18,324$
                </div>
            </footer>
        </div>
    );
};