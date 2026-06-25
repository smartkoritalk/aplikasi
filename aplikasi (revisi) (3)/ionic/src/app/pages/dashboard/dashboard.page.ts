import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { RouterLink } from '@angular/router';
import { MusicService } from '../../services/music.service';

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    IonicModule,
    CommonModule,
    RouterLink,
  ],

  templateUrl: './dashboard.page.html',

  styleUrls: ['./dashboard.page.scss'],
})

export class DashboardPage implements OnInit {

  progress: any;

  isMuted = false;

  constructor(
    private api: ApiService,
    private music: MusicService
  ) {}

  ngOnInit() {

    this.loadProgress();

    // ▶️ Play background music
    this.music.play();
  }

  loadProgress() {

    this.api.getProgress().subscribe({

      next: (res: any) => {

        this.progress = res;
      },

      error: (err) => {

        console.error(
          'Gagal mengambil data progress:',
          err
        );
      }
    });
  }

  // 🔊 Toggle music
  toggleMusic() {

    if (this.isMuted) {

      this.music.play();

    } else {

      this.music.stop();
    }

    this.isMuted = !this.isMuted;
  }

}