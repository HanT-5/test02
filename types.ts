
export interface Speaker {
  id: number;
  name: string;
  role: string;
  company: string;
  imageUrl: string;
  topic: string;
}

export interface EventProgram {
  time: string;
  title: string;
  speaker?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
