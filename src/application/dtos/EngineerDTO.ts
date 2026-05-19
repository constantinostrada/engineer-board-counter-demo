/**
 * Engineer Data Transfer Object
 * Used for transferring engineer data between layers
 */
export interface EngineerDTO {
  id: string;
  name: string;
  email: string;
  counter: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEngineerDTO {
  name: string;
  email: string;
}

export interface UpdateEngineerDTO {
  name?: string;
}

export interface IncrementCounterDTO {
  engineerId: string;
}
