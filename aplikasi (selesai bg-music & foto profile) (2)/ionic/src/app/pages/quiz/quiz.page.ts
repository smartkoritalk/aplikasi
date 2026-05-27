import { Component, OnInit } from '@angular/core';

import { IonicModule } from '@ionic/angular';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms'; // Tambahkan ini untuk [(ngModel)]

import { ApiService } from '../../services/api';



@Component({

  selector: 'app-quiz',

  standalone: true,

  imports: [IonicModule, CommonModule, FormsModule], // Masukkan FormsModule di sini

  templateUrl: './quiz.page.html',

  styleUrls: ['./quiz.page.scss']

})

export class QuizPage implements OnInit {

  // Variabel untuk kontrol UI

  selectedLevel: string = 'pemula';

  quizStarted: boolean = false;

  quizFinished: boolean = false;



  // Variabel Data Quiz

  questions: any[] = [];

  answers: any[] = [];

  currentIndex = 0;

  selectedAnswer = '';

  isCorrect = false;

  score = 0;



  constructor(private api: ApiService) {}



  ngOnInit() {

    // Kosongkan ngOnInit jika ingin quiz hanya mulai saat tombol diklik

  }



  // Fungsi untuk memulai quiz berdasarkan level yang dipilih

  startQuiz() {
    console.log('LEVEL:', this.selectedLevel);

    this.api.startQuiz(this.selectedLevel).subscribe({
      next: (res: any) => {
        console.log('API RESPONSE:', res);

        this.questions = res.questions ? res.questions : res;

        if (this.questions.length > 0) {
          this.quizStarted = true;
          this.quizFinished = false;
          this.currentIndex = 0;
          this.score = 0;
          this.answers = [];
        } else {
          alert('Pertanyaan kosong');
        }
      },

      error: (err) => {
        console.log('ERROR:', err);
        alert('API gagal dipanggil');
      }
    });
  }

  get currentQuestion() {

    return this.questions[this.currentIndex];

  }



  selectAnswer(option: string) {

    if (this.selectedAnswer) return;



    this.selectedAnswer = option;

    this.isCorrect = option === this.currentQuestion.answer;



    if (this.isCorrect) {

      this.score++;

    }



    this.answers.push({

      vocabulary_id: this.currentQuestion.vocabulary_id,

      answer: option

    });

  }



  nextQuestion() {

    this.selectedAnswer = '';



    if (this.currentIndex + 1 < this.questions.length) {

      this.currentIndex++;

    } else {

      this.quizFinished = true;

      this.submitResults();

    }

  }



  submitResults() {

    this.api.submitQuiz({ answers: this.answers }).subscribe((res: any) => {

      console.log('Quiz submitted successfully', res);

      // alert(`Selesai! Skor Anda: ${this.score}/${this.questions.length}`);

    });

  }

}