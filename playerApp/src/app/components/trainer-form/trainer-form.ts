import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Skill } from '../../models/skill';
import { TrainerService } from '../../services/trainer-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TrainerCreateUpdate } from '../../models/trainer-create-update';
import { CommonModule } from '@angular/common';
import { Trainer } from '../../models/trainer';

@Component({
  selector: 'app-trainer-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterLink],
  templateUrl: './trainer-form.html',
  styleUrls: ['./trainer-form.css']
})
export class TrainerForm implements OnInit {
  trainerForm!: FormGroup;
  isEditMode = false;
  trainerId: number | null = null;
  skills: Skill[] = [];
  selectedFile: File | null = null;
  currentPicture: string | null = null;
  imageUrlBase = 'http://localhost:5034/images/';
  imagePreviewUrl: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private service: TrainerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSkills();
    this.initForm();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.trainerId = +id;
        this.loadTrainer(this.trainerId);
      }
    });
  }

  initForm(): void {
    this.trainerForm = this.fb.group({
      trainerName: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      mobileNo: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],  // <-- email added here
      isExperienced: [false],
      pictureFile: [null],
      trainerSkills: this.fb.array([])
    });
  }

  loadSkills(): void {
    this.service.getSkills().subscribe({
      next: (data: Skill[]) => {
        this.skills = data;
      },
      error: (err) => {
        console.error('Error loading skills:', err);
        alert('Could not load skills. Please try again later.');
      }
    });
  }

  loadTrainer(id: number): void {
    this.service.getTrainer(id).subscribe({
      next: (trainer: Trainer) => {
        this.trainerForm.patchValue({
          trainerName: trainer.trainerName,
          dateOfBirth: trainer.dateOfBirth ? new Date(trainer.dateOfBirth).toISOString().split('T')[0] : '',
          mobileNo: trainer.mobileNo,
          email: trainer.email ,// <-- patch email here
          isExperienced:trainer.isExperienced
        });
        this.currentPicture = trainer.picture ?? null;
        this.imagePreviewUrl = this.currentPicture ? this.imageUrlBase + this.currentPicture : null;

        this.trainerSkills.clear();
        trainer.trainerSkills.forEach(cs => {
          this.addTrainerSkill(cs.skillId, cs.experience);
        });
      },
      error: (err) => {
        console.error('Error loading trainer for edit:', err);
        alert('Failed to load trainer details. Redirecting to list.');
        this.router.navigate(['/trainers']);
      }
    });
  }

  get trainerSkills(): FormArray {
    return this.trainerForm.get('trainerSkills') as FormArray;
  }

  newTrainerSkill(skillId: number = 0, experience: number = 0): FormGroup {
    return this.fb.group({
      skillId: [skillId, Validators.required],
      experience: [experience, [Validators.required, Validators.min(0)]]
    });
  }

  addTrainerSkill(skillId?: number, experience?: number): void {
    this.trainerSkills.push(this.newTrainerSkill(skillId, experience));
  }

  removeTrainerSkill(index: number): void {
    this.trainerSkills.removeAt(index);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviewUrl = reader.result;
      };
      reader.readAsDataURL(this.selectedFile);
    } else {
      this.selectedFile = null;
      this.imagePreviewUrl = null;
    }
  }

  onSubmit(): void {
    this.trainerForm.markAllAsTouched();
    this.markFormArrayControlsAsTouched(this.trainerSkills);

    if (this.trainerForm.invalid) {
      alert('Please fill in all required fields correctly.');
      return;
    }

    const formValues = this.trainerForm.value;

    const dateOfBirth = new Date(formValues.dateOfBirth);
    if (isNaN(dateOfBirth.getTime())) {
      alert('The Date of Birth you entered is not valid.');
      return;
    }

    const trainerSkillsData = formValues.trainerSkills.map((cs: any) => ({
      skillId: Number(cs.skillId),
      experience: Number(cs.experience)
    }));

    const trainerData: TrainerCreateUpdate = {
      trainerName: formValues.trainerName,
      dateOfBirth: dateOfBirth,
      mobileNo: formValues.mobileNo,
      email: formValues.email,  // <-- email here too
      isExperienced:formValues.isExperienced,
      pictureFile: this.selectedFile,
      trainerSkillsJson: JSON.stringify(trainerSkillsData)
    };

    if (this.isEditMode && this.trainerId !== null) {
      if (!this.selectedFile && this.currentPicture) {
        trainerData.picture = this.currentPicture;
      }
      this.service.updateTrainer(this.trainerId, trainerData).subscribe({
        next: () => {
          alert('Trainer updated successfully!');
          this.router.navigate(['/trainers']);
        },
        error: () => {
          alert('Failed to update trainer');
        }
      });
    } else {
      this.service.createTrainer(trainerData).subscribe({
        next: () => {
          alert('Trainer created successfully!');
          this.router.navigate(['/trainers']);
        },
        error: () => {
          alert('Failed to create trainer.');
        }
      });
    }
  }

  private markFormArrayControlsAsTouched(formArray: FormArray): void {
    formArray.controls.forEach(control => {
      if (control instanceof FormGroup) {
        Object.values(control.controls).forEach(innerControl => innerControl.markAsTouched());
      } else {
        control.markAsTouched();
      }
    });
  }
}
