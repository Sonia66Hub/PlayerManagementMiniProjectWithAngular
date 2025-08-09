import { PlayerTrainingAssignment } from "./player-training-assignment";

export interface Player {
    playerId:number,
    firstName:string,
    lastName:string,
    dateOfBirth?:string,
    fathersName:string,
    mothersName:string,
    mobileNo:string,
    imageUrl:string | null,
    nidNumber:string,
    email:string,
    height:number,
    playerWeight:number,
    lastEducationalQualification:string,
    gender: GenderMini;
    bloodGroup: BloodGroupMini;
    sportsType: SportsTypeMini;
    religion:ReligionMini,
    playerTrainingAssignments:PlayerTrainingAssignment[]
}

export interface GenderMini {
  genderId: number;
  genderName: string;
}

export interface BloodGroupMini {
  bloodGroupId: number;
  groupName: string;
}

export interface SportsTypeMini {
  sportsTypeId: number;
  typeName: string;
}

export interface ReligionMini {
  religionId: number;
  religionName: string;
}
