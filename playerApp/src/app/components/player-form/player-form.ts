import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlayerService } from '../../services/player-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Training } from '../../models/training';
import { Player } from '../../models/player';
import { PlayerCreateUpdate } from '../../models/player-create-update';

@Component({
  selector: 'app-player-form',
  imports: [CommonModule,FormsModule,ReactiveFormsModule,RouterLink],
  templateUrl: './player-form.html',
  styleUrl: './player-form.css'
})
export class PlayerForm implements OnInit {
  playerForm!:FormGroup;
  isEditMode = false;
  playerId:number| null = null;
  trainings : Training [] = [];
  sportsTypes: any[] = [];
  bloodGroups: any[] = [];
  religions: any[] = [];
  genders: any[] = [];
  selectedFile : File | null = null;
  imageUrlBase = 'http://localhost:5034';
  imagePreviewUrl:string | ArrayBuffer|null=null;
  currentPicture:string|null = null;
  constructor(private fb:FormBuilder,private service:PlayerService,private route:ActivatedRoute, private router: Router) {}

  ngOnInit(): void 
  {
    this.loadTrainings();
    this.initForm();
    this.loadDropdownData();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.playerId = +id;
        this.loadPlayer(this.playerId);
      }
    });
  }
  loadDropdownData(): void 
  {
    this.service.getSportsTypes().subscribe(data => this.sportsTypes = data);
    this.service.getBloodGroups().subscribe(data => this.bloodGroups = data);
    this.service.getReligions().subscribe(data => this.religions = data);
    this.service.getGenders().subscribe(data => this.genders = data);
  }

  initForm(): void 
  {
    this.playerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['',Validators.required],
      dateOfBirth: ['', Validators.required],
      fathersName: ['',Validators.required],
      mothersName:[''],
      mobileNo: ['', Validators.required],
      nidNumber:['',Validators.required],
      email:['', Validators.required],
      height: [null, Validators.required],
      playerWeight: [null, Validators.required],
      sportsTypeId: [null, Validators.required],
      bloodGroupId: [null, Validators.required],
      religionId: [null, Validators.required],
      genderId: [null, Validators.required],
      lastEducationalQualification:['',Validators.required],
      pictureFile: [null],
      playerTrainings: this.fb.array([])
    });
  }

  loadTrainings(): void 
  {
    this.service.getTrainings().subscribe({
      next: (data: Training[]) => {
        this.trainings = data;
      },
      error: (err) => {
        console.error('Error loading trainings:', err);
        alert('Could not load training. Please try again later.');
      }
    });
  }

  loadPlayer(id: number): void {
    this.service.getPlayer(id).subscribe({
      next: (player: Player) => 
      {
        const formatDateofBirth = player.dateOfBirth
    ? this.formatDateForInput(player.dateOfBirth): '';
    console.log('Received player data from API:', player);
console.log('Height:', player.height);
console.log('Weight:', player.playerWeight);
        this.playerForm.patchValue({
          
          firstName: player.firstName,
          lastName:player.lastName,
          dateOfBirth: formatDateofBirth,
          fathersName:player.fathersName,
          mothersName:player.mothersName,
          mobileNo: player.mobileNo,
          nidNumber: player.nidNumber,
          email: player.email,
          height: player.height,
          playerWeight: player.playerWeight,
          sportsTypeId: player.sportsType?.sportsTypeId,
          bloodGroupId: player.bloodGroup?.bloodGroupId,
          religionId: player.religion?.religionId,
          genderId: player.gender?.genderId,
          lastEducationalQualification: player.lastEducationalQualification,
        });
        this.currentPicture = player.imageUrl ?? null;       
        if (this.currentPicture) 
        {
          this.imagePreviewUrl = this.imageUrlBase + this.currentPicture;
        } 
        else 
        {
          this.imagePreviewUrl = null; 
        }
        this.playerTrainings.clear();
        player.playerTrainingAssignments.forEach(pt => {
        const formattedDate = pt.trainingDate
    ? this.formatDateForInput(pt.trainingDate): '';
        this.addPlayerTraining(pt.trainingName, formattedDate, pt.duration, pt.venue);
        });
      },
      error: (err) => {
        console.error('Error loading player for edit:', err);
        alert('Failed to load player details. Redirecting to list.');
        this.router.navigate(['/players']);
      }
    });
  }
  private formatDateForInput(dateStr: string): string {
  const date = new Date(dateStr);
  const userTimezoneOffset = date.getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() - userTimezoneOffset);
  return localDate.toISOString().split('T')[0]; // yyyy-MM-dd
  }
get playerTrainings(): FormArray {
  return this.playerForm.get('playerTrainings') as FormArray;
}

// newPlayerTrainingAssignment(trainingId: number = 0, trainingDate: string = '', duration: number = 0, venue: string = ''): FormGroup {
//   return this.fb.group({
//     trainingId: [trainingId, Validators.required],
//     trainingDate: [trainingDate, Validators.required],
//     duration: [duration, [Validators.required, Validators.min(1)]],
//     venue: [venue, Validators.required]
//   });
// }
newPlayerTrainingAssignment(trainingName: string = '', trainingDate: string = '', duration: number = 0, venue: string = ''): FormGroup {
  return this.fb.group({
    trainingName: [trainingName, Validators.required],
    trainingDate: [trainingDate, Validators.required],
    duration: [duration, [Validators.required, Validators.min(1)]],
    venue: [venue, Validators.required]
  });
}
addPlayerTraining(
  trainingName?: string,
  trainingDate?: string,
  duration?: number,
  venue?: string
): void {
  this.playerTrainings.push(
    this.newPlayerTrainingAssignment(trainingName,trainingDate, duration, venue)
  );
}
removePlayerTraining(index: number): void {
    this.playerTrainings.removeAt(index);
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
    this.playerForm.markAllAsTouched();
    this.markFormArrayControlsAsTouched(this.playerTrainings);
    if (this.playerForm.invalid) {
      alert('Please fill in all required fields.');
      return;
    }
    const formValues = this.playerForm.value;
    let dateOfBirth: Date;
    if (formValues.dateOfBirth) {
      dateOfBirth = new Date(formValues.dateOfBirth);
      if (isNaN(dateOfBirth.getTime())) {       
        alert('The Date of Birth you entered is not valid.');
        return;
      }
    } else { alert('Date of Birth is required.');  return; }
    // const playerTrainingsData = formValues.playerTrainings.map((pt: any) => ({
    //   trainingId: Number(pt.trainingId),
    //   trainingDate: pt.trainingDate,
    //   duration: Number(pt.duration),
    //   venue: pt.venue
    // }));
    const playerTrainingsData = formValues.playerTrainings.map((pt: any) => ({
    trainingName: pt.trainingName, 
    trainingDate: pt.trainingDate,
    duration: Number(pt.duration),
    venue: pt.venue
  }));
    const playerData: PlayerCreateUpdate = {
      firstName: formValues.firstName,
      lastName:formValues.lastName,
      fathersName:formValues.fathersName,
      mothersName:formValues.mothersName,
      mobileNo:formValues.mobileNo,
      nidNumber:formValues.nidNumber,
      email:formValues.email,
      height:formValues.height,
      playerWeight:formValues.playerWeight,
      sportsTypeId:formValues.sportsTypeId,
      bloodGroupId:formValues.bloodGroupId,
      religionId:formValues.religionId,
      genderId:formValues.genderId,
      dateOfBirth: dateOfBirth,
      pictureFile: this.selectedFile,
      lastEducationalQualification:formValues.lastEducationalQualification,
      playerTrainingAssignmentsJson: JSON.stringify(playerTrainingsData)
    };
    if (this.isEditMode && this.playerId !== null) {
      if (!this.selectedFile && this.currentPicture) {
        playerData.imageName = this.currentPicture;
      }
      this.service.updatePlayer(this.playerId, playerData).subscribe({
        next: () => {
          alert('Player updated successfully!');
          this.router.navigate(['/players']);
        },
        error: (err) => {        
          alert('Failed to update Player');
        }
      });
    } else {
      this.service.createPlayer(playerData).subscribe({
        next: () => {
          alert('Player created successfully!');
          this.router.navigate(['/players']);
        },
        error: (err) => {
          alert('Failed to create Player.');
        }
      });
    }
  }
  private markFormArrayControlsAsTouched(formArray: FormArray): void {
    formArray.controls.forEach(control => {
      if (control instanceof FormGroup) {
        Object.values(control.controls).forEach(innerControl => innerControl.markAsTouched());
      } else { control.markAsTouched(); }
    });
  }
}
