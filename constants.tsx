
import { Speaker, EventProgram } from './types';

export const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: "김철수",
    role: "수석 연구원",
    company: "Deep AI Lab",
    imageUrl: "https://picsum.photos/seed/speaker1/400/400",
    topic: "생성형 AI의 미래와 비즈니스 기회"
  },
  {
    id: 2,
    name: "이지연",
    role: "CEO",
    company: "FutureTech Solution",
    imageUrl: "https://picsum.photos/seed/speaker2/400/400",
    topic: "AI 기반 디지털 트랜스포메이션 전략"
  },
  {
    id: 3,
    name: "박준영",
    role: "기술 이사",
    company: "Global Tech Inc.",
    imageUrl: "https://picsum.photos/seed/speaker3/400/400",
    topic: "대규모 언어 모델(LLM) 실전 도입 가이드"
  }
];

export const SCHEDULE: EventProgram[] = [
  { time: "09:00 - 10:00", title: "개회식 및 기조 연설", speaker: "김철수 연구원" },
  { time: "10:10 - 11:30", title: "패널 토론: AI 윤리와 사회적 책임" },
  { time: "11:30 - 13:00", title: "네트워킹 런치" },
  { time: "13:00 - 14:30", title: "실무를 위한 LLM 파인튜닝 기법", speaker: "박준영 이사" },
  { time: "14:40 - 16:00", title: "AI 스타트업 생태계 변화와 투자 동향", speaker: "이지연 CEO" },
  { time: "16:10 - 17:00", title: "폐회식 및 Q&A" }
];
