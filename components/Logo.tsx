import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

function Logo({
    fontSize = "text-2xl",
    iconSize = 20,
} : {
    fontSize?: string;
    iconSize?: number;
}) {
  return (
    <Link 
        href="/"
        className={cn(
            "text-2xl font-bold flex items-center gap-3 group transition-all duration-300 hover:scale-105",
            fontSize
        )}
    >
        <div className='relative'>
            {/* Animated background glow */}
            <div className='absolute inset-0 rounded-xl bg-gradient-to-r from-violet-400 via-purple-500 to-indigo-600 opacity-75 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-300'></div>
            
            {/* Main icon container */}
            <div className='relative rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 p-2.5 shadow-lg group-hover:shadow-violet-500/25 transition-all duration-300'>
                <Zap size={iconSize} className='stroke-white drop-shadow-sm group-hover:stroke-yellow-100 transition-colors duration-300'/>
            </div>
        </div>
        
        <div className='flex items-center'>
            <span className='bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-extrabold tracking-tight group-hover:from-violet-500 group-hover:via-purple-500 group-hover:to-indigo-500 transition-all duration-300'>
                Tri
            </span>
            <span className='text-slate-700 dark:text-slate-200 font-bold tracking-tight group-hover:text-slate-600 dark:group-hover:text-slate-100 transition-colors duration-300'>
                GGsy
            </span>
            
            {/* Subtle accent dot */}
            <div className='w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 ml-1 opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300'></div>
        </div>
    </Link>
  )
}

export default Logo