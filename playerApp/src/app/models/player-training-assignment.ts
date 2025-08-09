import { Training } from "./training";

export interface PlayerTrainingAssignment {
    trainingId: number;
  trainingDate: string;
  duration: number;
  venue: string;
  playerId?: number;
  trainingName?: string;
  training?: Training;
}
