
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-semibold tracking-wider">
          2025년 5월 20일 | 서울 코엑스
        </div>
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight">
          AI로 설계하는 <br />
          <span className="gradient-text italic">미래의 패러다임</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          국내 최고의 AI 전문가들과 함께하는 단 하루의 지식 대향연. <br className="hidden md:block" />
          생성형 AI의 현재를 진단하고 비즈니스의 미래를 결정지을 통찰을 얻으세요.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all transform hover:-translate-y-1 shadow-xl shadow-blue-500/10">
            사전 등록 신청하기
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white border border-white/10 rounded-xl font-bold text-lg hover:bg-slate-700 transition-all">
            프로그램 일정 보기
          </button>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          <div>
            <div className="text-3xl font-bold text-white">20+</div>
            <div className="text-slate-500">글로벌 연사</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-slate-500">현장 참관객</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">15+</div>
            <div className="text-slate-500">테크 세션</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">1:1</div>
            <div className="text-slate-500">네트워킹 매칭</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
