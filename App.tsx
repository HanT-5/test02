
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Speakers from './components/Speakers';
import Schedule from './components/Schedule';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Intro Section */}
        <section className="py-24 bg-slate-950 relative">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img 
                src="https://picsum.photos/seed/tech/800/600" 
                alt="AI Technology" 
                className="relative rounded-3xl w-full shadow-2xl object-cover aspect-[4/3]" 
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">
                단순한 컨퍼런스를 넘어 <br />
                <span className="text-blue-500">새로운 통찰</span>을 제공합니다.
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                2025 AI 혁신 서밋은 단순한 기술 트렌드 나열이 아닌, 현업에서 즉시 적용 가능한 실질적인 전략을 공유합니다. 
                AI 도입의 기술적 장벽을 낮추고, 조직의 경쟁력을 극대화할 수 있는 핵심 지식의 집약체입니다.
              </p>
              <ul className="space-y-4">
                {[
                  "세계적 수준의 기술 전문가 직강",
                  "다양한 비즈니스 케이스 스터디",
                  "현장 전문가와의 심층 네트워킹",
                  "최신 AI 도구 핸즈온 데모"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-200">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <i className="fa-solid fa-check text-xs"></i>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Speakers />
        <Schedule />

        {/* Call to Action Section */}
        <section id="registration" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600 opacity-10 blur-3xl rounded-full translate-y-1/2"></div>
          <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
            <div className="glass-card p-12 md:p-20 rounded-[3rem] border border-blue-500/20">
              <h2 className="text-4xl md:text-6xl font-black mb-8">혁신에 합류할 준비가 되셨나요?</h2>
              <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
                한정된 좌석으로 조기 마감될 수 있습니다. <br />
                지금 신청하고 AI 시대를 앞서가는 리더가 되세요.
              </p>
              <div className="max-w-md mx-auto space-y-4">
                <input 
                  type="email" 
                  placeholder="이메일 주소를 입력하세요" 
                  className="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-xl shadow-blue-500/20">
                  무료 사전 등록하기
                </button>
                <p className="text-slate-500 text-sm italic">
                  * 사전 예약자에게는 특별 리포트가 증정됩니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;
