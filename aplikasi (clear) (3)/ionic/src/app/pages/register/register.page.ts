import { Component } from '@angular/core';

import {
  IonicModule,
  ToastController
} from '@ionic/angular';

import { FormsModule } from '@angular/forms';

import { ApiService } from '../../services/api';

import {
  Router,
  RouterLink
} from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',

  standalone: true,

  imports: [
    IonicModule,
    FormsModule,
    CommonModule,
    RouterLink
  ],

  templateUrl: './register.page.html',

  styleUrls: ['./register.page.scss'],
})

export class RegisterPage {

  name = '';

  email = '';

  password = '';

  loading = false;

  // supaya tidak error di html
  isToastOpen = false;

  constructor(
    private api: ApiService,

    private router: Router,

    private toastCtrl: ToastController
  ) {}

  // supaya tidak error
  setToastOpen(isOpen: boolean) {

    this.isToastOpen = isOpen;
  }

  register() {

    // VALIDASI
    if (
      !this.name ||
      !this.email ||
      !this.password
    ) {

      this.presentToast(
        'Semua kolom harus diisi!',
        'warning',
        'bottom'
      );

      return;
    }

    this.loading = true;

    this.api.register({

      name: this.name,

      email: this.email,

      password: this.password

    }).subscribe({

      next: async (res: any) => {

        this.loading = false;

        // tampilkan toast sukses
        const toast = await this.presentToast(
          'Registrasi telah berhasil 🎉',
          'success',
          'top'
        );

        // tunggu toast selesai tampil
        await toast.onDidDismiss();

        // redirect ke login
        this.router.navigate([
          '/login'
        ]);
      },

      error: async (err) => {

        console.error(err);

        this.loading = false;

        // AMBIL ERROR API
        const errorMsg =
          err.error?.message ||
          'Registrasi gagal';

        // TOAST ERROR
        await this.presentToast(
          errorMsg,
          'danger',
          'bottom'
        );
      }
    });
  }

  // TOAST HELPER
  async presentToast(
    msg: string,

    color:
      | 'success'
      | 'danger'
      | 'warning',

    position:
      | 'top'
      | 'bottom'
  ) {

    const toast =
      await this.toastCtrl.create({

        message: msg,

        duration: 2000,

        color: color,

        position: position
      });

    await toast.present();

    return toast;
  }

}