import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { ApiService } from '../../services/api';
import { addIcons } from 'ionicons';
import { volumeHighOutline } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listening',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './listening.page.html',
  styleUrls: ['./listening.page.scss']
})
export class ListeningPage {

  questions: any[] = [];
  currentQuestion: any = null;

  currentIndex = 0;
  selectedLevel = '';

  selectedAnswer = '';
  showResult = false;
  isCorrect = false;

  loading = false;
  quizStarted = false;
  quizFinished = false;
  score = 0;
  correctAnswers = 0;

  audio: HTMLAudioElement | null = null;

  constructor(
    private api: ApiService,
    private toastCtrl: ToastController,
    private router: Router,
  ) {
    addIcons({
      volumeHighOutline
    });
  }

  /* =========================
     START QUIZ
  ========================= */

  startQuiz() {
    if (!this.selectedLevel) {
      this.showToast('Pilih level terlebih dahulu');
      return;
    }

    this.resetQuizState();
    this.quizStarted = true;
    this.loadQuiz(this.selectedLevel);
  }

  /* =========================
     LOAD QUIZ
  ========================= */

  loadQuiz(level: string) {

    this.loading = true;

    this.api.listeningQuiz(level).subscribe({

      next: (res: any) => {

        this.questions = res.questions || [];

        if (!this.questions.length) {

          this.showToast('Soal belum tersedia');

          this.loading = false;
          this.quizStarted = false;

          return;
        }

        this.currentQuestion = this.questions[0];

        this.loading = false;
      },

      error: () => {

        this.loading = false;
        this.quizStarted = false;

        this.showToast('Gagal mengambil quiz');
      }
    });
  }

  /* =========================
     PLAY AUDIO
  ========================= */

  playAudio() {
    if (!this.currentQuestion?.audio) {
      this.showToast('Audio tidak tersedia');
      return;
    }

    this.stopAudio();

    try {
      this.audio = new Audio(this.currentQuestion.audio);

      this.audio.play().catch(() => {
        this.showToast('Audio gagal diputar');
      });

    } catch {
      this.showToast('Terjadi kesalahan audio');
    }
  }

  /* =========================
     ANSWER
  ========================= */

  answer(option: string) {

    if (this.showResult) return;

    this.selectedAnswer = option;

    this.isCorrect =
      option === this.currentQuestion.answer;

    this.showResult = true;

    if (this.isCorrect) {
      this.score++;
    }
  }
  /* =========================
     NEXT
  ========================= */

  nextQuestion() {
    this.stopAudio();

    this.currentIndex++;
    this.showResult = false;
    this.selectedAnswer = '';

    if (this.currentIndex < this.questions.length) {
      this.currentQuestion = this.questions[this.currentIndex];
      return;
    }

    this.quizFinished = true;
    this.stopAudio();
    this.showToast('🎉 Quiz selesai');
  }

  goToDashboard() {
    this.resetAll();
    this.router.navigate(['/dashboard']);
  }

  /* =========================
     HELPERS
  ========================= */

  private stopAudio() {
    if (!this.audio) return;

    this.audio.pause();
    this.audio.currentTime = 0;
    this.audio = null;
  }

  private resetQuizState() {
    this.currentIndex = 0;
    this.selectedAnswer = '';
    this.showResult = false;
    this.isCorrect = false;
    this.quizFinished = false;
  }

  private resetAll() {

    this.stopAudio();

    this.questions = [];
    this.currentQuestion = null;

    this.currentIndex = 0;
    this.selectedAnswer = '';

    this.showResult = false;
    this.isCorrect = false;

    this.selectedLevel = '';
    this.quizStarted = false;

    this.score = 0;
    this.correctAnswers = 0;
  }

  private async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 1800,
      position: 'top',
      color: 'light'
    });

    await toast.present();
  }

}