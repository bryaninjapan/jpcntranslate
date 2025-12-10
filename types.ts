export interface TranslationSegment {
  original: string;
  translation: string;
  explanation: string;
  nuance: string;
}

export interface TranslationResponse {
  segments: TranslationSegment[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}