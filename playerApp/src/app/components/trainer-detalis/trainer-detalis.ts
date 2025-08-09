import { Component, OnInit } from '@angular/core';
import { Trainer } from '../../models/trainer';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TrainerService } from '../../services/trainer-service';
import { CommonModule } from '@angular/common';
import { Skill } from '../../models/skill';

@Component({
  selector: 'app-trainer-detalis',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './trainer-detalis.html',
  styleUrls: ['./trainer-detalis.css']  // fixed from styleUrl to styleUrls
})
export class TrainerDetalis implements OnInit {
  trainer: Trainer | undefined;
  skills: Skill[] = [];
  imageUrlBase = 'http://localhost:5034/images/';

  constructor(
    private route: ActivatedRoute,
    private service: TrainerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.service.getSkills().subscribe({
      next: (skills) => {
        this.skills = skills;
        this.route.paramMap.subscribe(params => {
          const id = Number(params.get('id'));
          if (id) {
            this.loadTrainer(id);
          } else {
            this.router.navigate(['/trainers']);
          }
        });
      },
      error: (err) => {
        console.error('Error loading all skills:', err);
        alert('Failed to load skills data. Display might be incomplete.');
        this.route.paramMap.subscribe(params => {
          const id = Number(params.get('id'));
          if (id) {
            this.loadTrainer(id);
          } else {
            this.router.navigate(['/trainers']);
          }
        });
      }
    });
  }

  loadTrainer(id: number): void {
    this.service.getTrainer(id).subscribe({
      next: (trainer) => {
        this.trainer = trainer;

        if (this.trainer && this.trainer.trainerSkills && this.skills.length > 0) {
          this.trainer.trainerSkills = this.trainer.trainerSkills.map(cs => {
            if (cs.skill && cs.skill.skillName) {
              return cs;
            } else {
              const foundSkill = this.skills.find(s => s.skillId === cs.skillId);
              return { ...cs, skill: foundSkill };
            }
          });
        }
        console.log('Loaded Trainer Data:', this.trainer);
      },
      error: (err) => {
        console.error('Failed to load trainer:', err);
        this.router.navigate(['/trainers']);
      }
    });
  }

  deleteTrainer(id: number | undefined): void {
    if (id === undefined) {
      console.warn('Trainer ID is undefined.');
      return;
    }
    if (confirm('Are you sure you want to delete this trainer?')) {
      this.service.deleteTrainer(id).subscribe({
        next: () => {
          console.log('Deleted successfully.');
          this.router.navigate(['/trainers']);
        },
        error: (err) => {
          console.error('Failed to delete trainer:', err);
          alert('Failed to delete trainer.');
        }
      });
    }
  }
}
