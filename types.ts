export enum LevelId {
  S1 = 'S1',
  S2 = 'S2',
  S3 = 'S3',
  S4 = 'S4',
  S5 = 'S5',
  S6 = 'S6',
}

export interface LevelData {
  id: LevelId;
  title: string;
  hook: string;
  math: string; // LaTeX string
  pythonCode: string;
  variableInstruction: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
