import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    CommonModule,
    RouterModule
  ],
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss']
})
export class ForgotPasswordPage {

  email = '';
  isLoading = false;
  showError = false;

  constructor(
    private api: ApiService,
    private toastController: ToastController
  ) {}

  async sendResetLink() {
    // Validasi email sebelum request
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.email || !emailRegex.test(this.email)) {
      this.showError = true;
      return;
    }

    this.showError = false;
    this.isLoading = true;

    this.api.forgotPassword(this.email).subscribe({
      next: async (res: any) => {
        this.isLoading = false;
        const toast = await this.toastController.create({
          message: 'Reset link sent to email ✨',
          duration: 2000,
          color: 'success',
          position: 'bottom'
        });
        await toast.present();
      },
      error: async (err: any) => {
        this.isLoading = false;
        const message = err?.error?.message || 'Gagal mengirim reset link. Coba lagi.';
        const toast = await this.toastController.create({
          message,
          duration: 3000,
          color: 'danger',
          position: 'bottom'
        });
        await toast.present();
      }
    });
  }
}