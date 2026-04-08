export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface StudySession {
  id: string;
  query: string;
  isReference: boolean;
  studyContent: string;
  messages: Message[];
  createdAt: Date;
}

export type AppView = 'home' | 'study' | 'chat';

export type LayerName =
  | 'original-language'
  | 'historical-cultural'
  | 'intertextuality'
  | 'western-interpretation'
  | 'historical-theology'
  | 'personal-reflection';

export const LAYER_TITLES: Record<LayerName, string> = {
  'original-language': 'Original Language',
  'historical-cultural': 'Historical & Cultural Context',
  'intertextuality': 'Intertextuality & Literary Connections',
  'western-interpretation': 'Western Cultural Interpretation & Its Challenges',
  'historical-theology': 'Historical Theology',
  'personal-reflection': 'Personal Reflection',
};

export const LAYER_NUMBERS: Record<LayerName, number> = {
  'original-language': 1,
  'historical-cultural': 2,
  'intertextuality': 3,
  'western-interpretation': 4,
  'historical-theology': 5,
  'personal-reflection': 6,
};
