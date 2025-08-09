import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Player } from '../models/player';
import { Training } from '../models/training';
import { PlayerCreateUpdate } from '../models/player-create-update';

@Injectable({
  providedIn: 'root'
})
export class PlayerService 
{
  private apiUrl = 'http://localhost:5034/api/Players'; 
  private trainingsApiUrl = 'http://localhost:5034/api/Trainings';
  constructor(private http:HttpClient) { }

  getPlayers():Observable<Player[]>
  {
    return this.http.get<Player[]>(`${this.apiUrl}`)
  }

  getPlayer(id:number):Observable<Player>
  {
    return this.http.get<Player>(`${this.apiUrl}/${id}`)
  }

  getTrainings():Observable<Training[]>
  {
    return this.http.get<Training[]>(`${this.trainingsApiUrl}`)
  } 

  deletePlayer(id:number):Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/${id}`)
  }

  private _buildFormData(player:PlayerCreateUpdate, playerId?:number,dateFieldName: string = 'dateOfBirth'):FormData
  {
    const formData = new FormData();
    if (playerId !== undefined)
    {
      formData.append('playerId', playerId.toString());
    }
    formData.append('firstName',player.firstName);
    formData.append('lastName',player.lastName);
    // formData.append('name',player.name);
    formData.append(dateFieldName,player.dateOfBirth.toISOString());
    formData.append('fathersName',player.fathersName);
    formData.append('mothersName',player.mothersName);
    formData.append('mobileNo',player.mobileNo);

    if (player.pictureFile) 
    {
      formData.append('pictureFile', player.pictureFile, player.pictureFile.name);
    }
    else if (player.imageName && playerId !== undefined) 
    {
      formData.append('imageName', player.imageName);  
    }

    formData.append('nidNumber', player.nidNumber ?? '');
    formData.append('email',player.email);
    formData.append('genderId',player.genderId.toString()),
    formData.append('height',player.height.toString());
    formData.append('playerWeight',player.playerWeight.toString());
    formData.append('lastEducationalQualification',player.lastEducationalQualification);
    formData.append('sportsTypeId',player.sportsTypeId.toString());
    formData.append('bloodGroupId',player.bloodGroupId.toString());
    formData.append('religionId',player.religionId.toString());
    formData.append('playerTrainingAssignmentsJson', player.playerTrainingAssignmentsJson);

    return formData;
  }

  createPlayer(player:PlayerCreateUpdate):Observable<Player>
  {
    const formData = this._buildFormData(player, undefined, 'dateOfBirth');
    return this.http.post<Player>(this.apiUrl, formData);
  }

  updatePlayer(id: number, player: PlayerCreateUpdate): Observable<any>
  {
    const formData = this._buildFormData(player, id, 'dateOfBirth');
    return this.http.put(`${this.apiUrl}/${id}`, formData);  
  }

  getSportsTypes(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:5034/api/SportsTypes');
}

getBloodGroups(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:5034/api/BloodGroups');
}

getReligions(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:5034/api/Religions');
}

getGenders(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:5034/api/Genders');
}
  

}
