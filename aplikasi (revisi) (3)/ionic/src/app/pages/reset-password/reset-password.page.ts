import { Component, OnInit } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  IonicModule,
  ToastController,
  LoadingController
} from '@ionic/angular';

import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    ReactiveFormsModule
  ]
})
export class ResetPasswordPage implements OnInit {

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private authService: AuthService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private router: Router
  ) {

    this.form = this.fb.group({
      email: [''],
      otp: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(6)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],
      password_confirmation: ['', [
        Validators.required
      ]]
    });

  }

  ngOnInit(): void {

    const email =
      this.route.snapshot.queryParamMap.get('email');

    if (email) {
      this.form.patchValue({
        email
      });
    }
  }

  async submit(): Promise<void> {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Reset password...'
    });

    await loading.present();

    this.authService.resetPassword(
      this.form.value
    ).subscribe({

      next: async (response) => {

        await loading.dismiss();

        const toast = await this.toastCtrl.create({
          message: response.message,
          duration: 2000,
          color: 'success'
        });

        await toast.present();

        // redirect login
        this.router.navigateByUrl('/login');
      },

      error: async (err) => {

        await loading.dismiss();

        const message =
          err?.error?.message ||
          'Terjadi kesalahan';

        const toast = await this.toastCtrl.create({
          message,
          duration: 3000,
          color: 'danger'
        });

        await toast.present();
      }
    });
  }
}