
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 border-t border-white/10 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-black gradient-text mb-6">AI SUMMIT 2025</h2>
            <p className="text-slate-400 max-w-sm mb-6">
              미래 기술의 중심에서 혁신을 만납니다. <br />
              대한민국 최고의 전문가들이 전하는 생생한 인공지능 이야기.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors"><i className="fa-brands fa-instagram"></i></a>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-6">바로가기</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">이벤트 소개</a></li>
              <li><a href="#" className="hover:text-white transition-colors">연사 리스트</a></li>
              <li><a href="#" className="hover:text-white transition-colors">세션 상세 정보</a></li>
              <li><a href="#" className="hover:text-white transition-colors">오시는 길</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-6">문의처</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>이메일: info@aisummit2025.com</li>
              <li>전화: 02-123-4567</li>
              <li>주최: AI 혁신 협회</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2025 AI Innovation Summit. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">개인정보처리방침</a>
            <a href="#" className="hover:text-white">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
