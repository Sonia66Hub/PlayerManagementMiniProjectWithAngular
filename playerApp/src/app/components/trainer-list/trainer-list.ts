import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { TrainerService } from '../../services/trainer-service';
import { Trainer } from '../../models/trainer';
import { Skill } from '../../models/skill';

@Component({
  selector: 'app-trainer-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trainer-list.html',
  styleUrls: ['./trainer-list.css'],  // fixed typo from styleUrl
})
export class TrainerList implements OnInit {
  trainers: Trainer[] = [];
  skills: Skill[] = [];
  imageUrlBase = 'http://localhost:5034/images/';

  constructor(
    private service: TrainerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.service.getSkills().subscribe({
      next: (skills) => {
        this.skills = skills;
        this.loadTrainers();
      },
      error: (err) => {
        console.error('Failed to load skill data:', err);
        alert('Failed to load skill data.');
        this.loadTrainers();
      },
    });
  }

  loadTrainers(): void {
    this.service.getTrainers().subscribe({
      next: (data) => {
        this.trainers = data.map(trainer => {
          trainer.trainerSkills = trainer.trainerSkills.map(ts => {
            let skillName = ts.skill?.skillName;
            if (!skillName) {
              const foundSkill = this.skills.find(s => s.skillId === ts.skillId);
              skillName = foundSkill ? foundSkill.skillName : 'Unknown Skill';
            }
            return { ...ts, skillName };
          });
          return trainer;
        });
      },
      error: (err) => {
        console.error('Failed to load trainers:', err);
        alert('Failed to load trainers.');
      },
    });
  }

  deleteTrainer(id: number): void {
    if (!confirm('Are you sure you want to delete this trainer?')) return;

    this.service.deleteTrainer(id).subscribe({
      next: () => {
        console.log(`Trainer with ID ${id} deleted successfully.`);
        this.trainers = this.trainers.filter(t => t.trainerId !== id);
      },
      error: (err) => {
        console.error('Failed to delete trainer:', err);
        alert('Failed to delete trainer.');
      },
    });
  }
}
