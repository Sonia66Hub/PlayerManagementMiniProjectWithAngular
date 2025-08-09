export interface TrainerCreateUpdate {
trainerId?: number;      
trainerName: string;
dateOfBirth: Date;          
mobileNo: string;
email:string;
isExperienced:boolean;
pictureFile?: File | null;  
picture?: string;
trainerSkillsJson: string;
}
