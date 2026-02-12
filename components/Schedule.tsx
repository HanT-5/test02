
import React from 'react';
import { SCHEDULE } from '../constants';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">프로그램 일정</h2>
          <p className="text-slate-400 text-lg">최신 트렌드와 기술적 깊이를 모두 담았습니다.</p>
        </div>
        
        <div className="space-y-6">
          {SCHEDULE.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 p-6 rounded-2xl glass-card border-l-4 border-blue-500 transition-all hover:bg-white/10">
              <div className="md:w-48 flex-shrink-0 text-xl font-bold text-blue-400">
                {item.time}
              </div>
              <div className="flex-grow">
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                {item.speaker && (
                  <div className="flex items-center text-slate-400">
                    <i className="fa-solid fa-microphone-lines mr-2"></i>
                    <span>{item.speaker}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
