
import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

const Header: React.FC = () => {
    return (
        <header className="w-full max-w-2xl mx-auto py-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 flex items-center justify-center gap-3">
                <SparklesIcon className="w-8 h-8"/>
                AI Virtual Stylist
            </h1>
        </header>
    );
};

export default Header;
