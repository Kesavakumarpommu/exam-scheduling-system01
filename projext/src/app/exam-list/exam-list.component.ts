import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExamService } from '../services/exam.service';

@Component({
  selector: 'app-exam-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './exam-list.component.html'
})
export class ExamListComponent {
  examService = inject(ExamService);
  private fb = inject(FormBuilder);

  examForm = this.fb.group({
    subject: ['', Validators.required],
    date: ['', Validators.required],
    room: ['', Validators.required]
  });

  onSubmit() {
    if (this.examForm.valid) {
      this.examService.addExam(this.examForm.value as any);
      this.examForm.reset();
    }
  }
}
