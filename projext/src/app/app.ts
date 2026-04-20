import { Component } from '@angular/core';
import { ExamListComponent } from './exam-list/exam-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExamListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { // <--- Ensure this says AppComponent
  title = 'exam-scheduler';
}
