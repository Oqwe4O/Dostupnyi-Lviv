import { IsUUID } from "class-validator";

export class ReactionDto {
    @IsUUID()  
    deviceId!: string;
}