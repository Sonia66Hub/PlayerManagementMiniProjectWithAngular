import { TrainerSkill } from "./trainer-skill";

export interface Trainer {
trainerId: number;    
trainerName: string;
dateOfBirth: Date;      
mobileNo: string;
picture: string | null; 
email:string;
isExperienced:boolean;
trainerSkills: TrainerSkill[]; 
}
