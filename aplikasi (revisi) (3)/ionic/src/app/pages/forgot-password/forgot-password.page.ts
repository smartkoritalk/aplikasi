import { Component, inject } from '@angular/core'; // Tambahkan inject ke sini
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

// Ambil SEMUA kebutuhan Ionic dari satu pintu: '@ionic/angular/standalone'
import {
  ToastController,
  LoadingController,
  NavController,
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonInput, 
  IonButton,
} from '@ionic/angular/standalone'; 

import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonItem, 
    IonInput, 
    IonButton
  ],
  // Tambahkan providers controller di tingkat komponen agar instansinya aktif secara standalone
  providers: [ToastController, LoadingController, NavController] 
})
export class ForgotPasswordPage {

  form: FormGroup;

  // Gunakan inject() modern untuk menjamin service berjalan mulus di komponen standalone
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toastCtrl = inject(ToastController);
  private loadingCtrl = inject(LoadingController);
  private navCtrl = inject(NavController);

  constructor() {
    this.form = this.fb.group({
      email: ['', [
        Validators.required,
        Validators.email
      ]]
    });
  }

  async submit(): Promise<void> {
    // Log ini untuk memastikan tombol berhasil memicu fungsi di console browser kamu
    console.log('Tombol Kirim OTP berhasil diklik. Status Form:', this.form.valid);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Mengirim OTP...',
      backdropDismiss: false // Mencegah loading tertutup tidak sengaja jika user mengetuk layar
    });

    await loading.present();

    this.authService.forgotPassword(this.form.value.email).subscribe({
      next: async (response: any) => {
        console.log('Respon sukses backend:', response);
        await loading.dismiss();

        const toast = await this.toastCtrl.create({
          message: response?.message || 'Kode OTP berhasil dikirim!',
          duration: 2000,
          color: 'success',
          position: 'top' // Memastikan toast muncul di area atas layar mobile agar terlihat jelas
        });

        await toast.present();

        this.navCtrl.navigateForward('/reset-password', {
          queryParams: {
            email: this.form.value.email
          }
        });
      },

      error: async (err: any) => {
        console.error('Respon gagal backend:', err);
        await loading.dismiss();

        const message = err?.error?.message || 'Terjadi kesalahan sistem';

        const toast = await this.toastCtrl.create({
          message,
          duration: 3000,
          color: 'danger',
          position: 'top'
        });

        await toast.present();
      }
    });
  }
}