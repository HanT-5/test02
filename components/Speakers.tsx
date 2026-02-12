
import React from 'react';
import { SPEAKERS } from '../constants';

const Speakers: React.FC = () => {
  return (
    <section id="speakers" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">주요 연사 라인업</h2>
          <p className="text-slate-400 text-lg">업계 혁신을 주도하는 글로벌 리더들의 세션</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SPEAKERS.map((speaker) => (
            <div key={speaker.id} className="group relative overflow-hidden rounded-3xl glass-card transition-all hover:-translate-y-2">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={speaker.imageUrl} 
                  alt={speaker.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{speaker.name}</h3>
                    <p className="text-blue-400 font-medium">{speaker.role} @ {speaker.company}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-slate-300 font-semibold leading-snug">
                    "{speaker.topic}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
