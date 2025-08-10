export interface GREQuestion {
  id?: string;
  question_text: string;
  subject: 'Verbal' | 'Non-Verbal';
  topic: string;
  solution: string;
  user_mistake?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  created_at?: string;
  user_id?: string;
}

export interface AnalysisResult {
  subject: 'Verbal' | 'Non-Verbal';
  topic: string;
  solution: string;
  user_mistake?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const VERBAL_TOPICS = [
  'Text Completion',
  'Sentence Equivalence',
  'Reading Comprehension',
  'Critical Reasoning',
  'Vocabulary',
];

export const NON_VERBAL_TOPICS = [
  'Arithmetic',
  'Algebra',
  'Geometry',
  'Data Analysis',
  'Quantitative Comparison',
  'Problem Solving',
];