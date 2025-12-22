'use client';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Page(){
    return <div className="w-full h-screen flex flex-col items-center justify-center">
        <div className="h-full flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col gap-2 items-center justify-center">
                <span className="text-7xl font-bold text-gray-300 flex items-center">404</span>
                <span className="text-xl text-gray-300">Site Not Found!</span>
            </div>
            <div className="w-3/4 md:w-3/5 text-center">
                <h1 className="font-semibold text-lg">Hi, I&apos;m Muhammad Ilham Mutaqin</h1>
                <p className="mt-1 text-sm">A student who enjoys exploring new things in the world of software development, design, AI, and cyber security.</p>
            </div>
        </div>
        <div className="text-center my-10">
            <span className="text-gray-400 text-sm">Find Me!</span>
            <div className="flex gap-8 mt-2">
                <Link href={"https://github.com/mutaqinmi"} target="_blank" className="flex gap-1 items-center border-b border-black">
                    <span>GitHub</span>
                    <ArrowUpRight size={16}/>
                </Link>
                <Link href={"https://linkedin.com/in/mutaqinmi"} target="_blank" className="flex gap-1 items-center border-b border-black">
                    <span>LinkedIn</span>
                    <ArrowUpRight size={16}/>
                </Link>
            </div>
        </div>
    </div>
}