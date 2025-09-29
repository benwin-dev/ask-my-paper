export type AskRequest = {
  question: string;
  k?: number;
  fetch_k?: number | null;
  lambda_mult?: number;
  model?: string;
  temperature?: number;
  streaming?: boolean; // currently ignored by Python path
  score_threshold?: number | null;
};

export type AskResponse = {
  ok: boolean;
  answer?: string;
  error?: string;
};
