/**
 * Activity Data Transfer Object
 * Used for transferring activity data between layers
 */
export interface ActivityDTO {
  id: string;
  engineerId: string;
  description: string;
  timestamp: Date;
}

export interface CreateActivityDTO {
  engineerId: string;
  description: string;
}
