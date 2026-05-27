import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [IonicModule, RouterModule, RouterLink, RouterOutlet],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {

  constructor(private router: Router) {}

  logout() {
    localStorage.setItem('is_logged_in', 'false');
    this.router.navigate(['/home']);
  }
}