export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Category =
  | 'C#'
  | '.NET Core'
  | 'ASP.NET APIs'
  | 'Entity Framework'
  | 'LINQ'
  | 'SQL Server'
  | 'Design Patterns'
  | 'Microservices'
  | 'Docker'
  | 'Azure'
  | 'Testing'
  | 'Architecture'
  | 'Angular + .NET';

export type QuestionType = 'multiple-choice' | 'open-question';

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  answer: string;
  options?: Option[];
  correctOptionId?: string;
  tags: string[];
}
