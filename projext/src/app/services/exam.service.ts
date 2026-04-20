import { Injectable, signal } from '@angular/core';

export interface Exam {
  id: number;
  subject: string;
  date: string;
  room: string;
}

@Injectable({ providedIn: 'root' })
export class ExamService {
  // Use signals for easy state management
  exams = signal<Exam[]>([
    { id: 1, subject: 'Math', date: '2026-05-10', room: 'A1' }
  ]);

  addExam(exam: Omit<Exam, 'id'>) {
    const newExam = { ...exam, id: Date.now() };
    this.exams.update(current => [...current, newExam]);
  }

  deleteExam(id: number) {
    this.exams.update(current => current.filter(e => e.id !== id));
  }
}
