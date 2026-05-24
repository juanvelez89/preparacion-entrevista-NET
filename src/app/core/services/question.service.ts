import { Injectable } from '@angular/core';
import { Question, Category, Difficulty } from '../models/question.model';
import { QUESTIONS } from '../../data/questions.data';

@Injectable({ providedIn: 'root' })
export class QuestionService {

  getAll(): Question[] {
    return QUESTIONS;
  }

  getCategories(): Category[] {
    return [...new Set(QUESTIONS.map(q => q.category))];
  }

  getDifficulties(): Difficulty[] {
    return ['Beginner', 'Intermediate', 'Advanced'];
  }

  getFiltered(category?: Category, difficulty?: Difficulty): Question[] {
    return QUESTIONS.filter(q => {
      const matchCat = category ? q.category === category : true;
      const matchDiff = difficulty ? q.difficulty === difficulty : true;
      return matchCat && matchDiff;
    });
  }

  getById(id: string): Question | undefined {
    return QUESTIONS.find(q => q.id === id);
  }

  shuffle(questions: Question[]): Question[] {
    return [...questions].sort(() => Math.random() - 0.5);
  }
}
