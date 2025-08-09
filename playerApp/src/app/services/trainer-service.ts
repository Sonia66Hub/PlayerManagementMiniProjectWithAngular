import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Trainer } from '../models/trainer';
import { Skill } from '../models/skill';
import { TrainerCreateUpdate } from '../models/trainer-create-update';

@Injectable({ providedIn: 'root' })
export class TrainerService {
  private apiUrl = 'http://localhost:5034/api/Trainers';
  private skillsApiUrl = 'http://localhost:5034/api/Skills';

  constructor(private http: HttpClient) {}

  // Get all trainers
  getTrainers(): Observable<Trainer[]> {
    return this.http.get<Trainer[]>(this.apiUrl);
  }

  // Get one trainer by ID
  getTrainer(id: number): Observable<Trainer> {
    return this.http.get<Trainer>(`${this.apiUrl}/${id}`);
  }

  // Get all skills
  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(this.skillsApiUrl);
  }

  // Create a new trainer
  createTrainer(trainer: TrainerCreateUpdate): Observable<Trainer> {
    const formData = this._buildFormData(trainer);
    return this.http.post<Trainer>(this.apiUrl, formData);
  }

  // Update existing trainer
  updateTrainer(id: number, trainer: TrainerCreateUpdate): Observable<any> {
    const formData = this._buildFormData(trainer, id);
    return this.http.put(`${this.apiUrl}/${id}`, formData);
  }

  // Delete trainer by ID
  deleteTrainer(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Internal helper to build multipart FormData
  private _buildFormData(
    trainer: TrainerCreateUpdate,
    trainerId?: number,
    dateFieldName: string = 'dateOfBirth'
  ): FormData {
    const formData = new FormData();

    if (trainerId !== undefined) {
      formData.append('trainerId', trainerId.toString());
    }

    formData.append('trainerName', trainer.trainerName);
    formData.append(dateFieldName, trainer.dateOfBirth.toISOString());
    formData.append('mobileNo', trainer.mobileNo);
    formData.append('isExperienced', trainer.isExperienced.toString());
    formData.append('email', trainer.email);

    if (trainer.pictureFile) {
      formData.append('pictureFile', trainer.pictureFile, trainer.pictureFile.name);
    } else if (trainer.picture && trainerId !== undefined) {
      formData.append('picture', trainer.picture);
    }

    formData.append('trainerSkillsJson', trainer.trainerSkillsJson);

    return formData;
  }
}
