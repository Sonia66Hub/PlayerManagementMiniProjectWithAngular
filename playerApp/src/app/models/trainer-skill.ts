import { Skill } from "./skill";

export interface TrainerSkill {
trainerId?: number; 
skillId: number;
skill?: Skill;  
skillName?: string;      
experience: number;
}
