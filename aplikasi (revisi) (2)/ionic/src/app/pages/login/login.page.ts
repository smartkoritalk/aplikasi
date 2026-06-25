import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, FormsModule, RouterLink],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  email = '';
  password = '';

  constructor(private api: ApiService, 
    private router: Router  ) {}

  login() {
    this.api.login({
      email: this.email,
      password: this.password
    }).subscribe((res: any) => {
      localStorage.setItem('token', res.token);

      // redirect ke quiz
      this.router.navigate(['/dashboard']);
    });
  }
}