import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Player } from '../../models/player';
import { Training } from '../../models/training';
import { PlayerService } from '../../services/player-service';

@Component({
  selector: 'app-player-list',
  imports: [CommonModule,RouterLink],
  templateUrl: './player-list.html',
  styleUrls: ['./player-list.css']
})
export class PlayerList implements OnInit {
  players:Player[] = [];
  trainings:Training[] = [];
  imageUrlBase = 'http://localhost:5034';
  constructor(private service:PlayerService,private router:Router){}
  ngOnInit(): void {
    this.service.getTrainings().subscribe({
      next: (trainings) => {
        this.trainings = trainings;
        this.loadPlayers();
      },
      error: (err) => {
       alert('Failed to load skill data.');
        this.loadPlayers();
      }
    });
  }

  loadPlayers():void
  {

    this.service.getPlayers().subscribe({
      next:(data)=>
      {
        console.log('Players:', data);
        this.players = data.map(p=>
        {
          p.playerTrainingAssignments = p.playerTrainingAssignments.map(ps=>{
            let trainingNameFromBackend = ps.training?.trainingName;
            let trainingNameFromLookup = '';
            if(!trainingNameFromBackend)
            {
              const foundTraining = this.trainings.find(t=>t.trainingId===ps.trainingId)
              trainingNameFromLookup = foundTraining ? foundTraining.trainingName : 'Unknown Training';
            }
            return{...ps, trainingName:trainingNameFromBackend || trainingNameFromLookup
            };
          });
          return p;
        });
      },
      error:(err)=>{
        alert('Failed to Load Players')
      }
    });
  }

  
  deletePlayer(id: number): void {
  if (confirm('Are you sure want to delete this Player?')) {
    this.service.deletePlayer(id).subscribe({
      next: (res) => {
        console.log(res.message);
        this.players = this.players.filter(p => p.playerId !== id);
      },
      error: (err) => {
        console.error('Delete error:', err);
        alert('Failed to delete Player');
      }
    });
  }
}

}
