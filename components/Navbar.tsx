
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-black gradient-text">AI SUMMIT 2025</div>
        <div className="hidden md:flex space-x-8 font-medium text-slate-300">
          <a href="#hero" className="hover:text-blue-400 transition-colors">홈</a>
          <a href="#speakers" className="hover:text-blue-400 transition-colors">연사 소개</a>
          <a href="#schedule" className="hover:text-blue-400 transition-colors">프로그램</a>
          <a href="#registration" className="hover:text-blue-400 transition-colors">등록하기</a>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105">
          지금 신청하기
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
