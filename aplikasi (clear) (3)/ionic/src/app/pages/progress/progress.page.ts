import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './progress.page.html',
  styleUrls: ['./progress.page.scss']
})
export class ProgressPage implements OnInit {

  progress: any;

  progressPercent = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProgress();
  }

  loadProgress() {

    this.api.getProgress().subscribe((res: any) => {

      this.progress = res;

      // contoh XP max = 100
      this.progressPercent = (res.xp / 100) * 100;

    });
  }
}