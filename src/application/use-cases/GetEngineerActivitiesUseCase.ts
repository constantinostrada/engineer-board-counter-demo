import { Activity } from '@/domain/entities/Activity';
import { IActivityRepository } from '@/domain/repositories/IActivityRepository';
import { ActivityDTO } from '../dtos/ActivityDTO';

/**
 * Get Engineer Activities Use Case
 * Retrieves all activities for a specific engineer
 */
export class GetEngineerActivitiesUseCase {
  constructor(private readonly activityRepository: IActivityRepository) {}

  async execute(engineerId: string): Promise<ActivityDTO[]> {
    const activities = await this.activityRepository.findByEngineerId(engineerId);
    return activities.map((activity) => this.toDTO(activity));
  }

  private toDTO(activity: Activity): ActivityDTO {
    return {
      id: activity.id,
      engineerId: activity.engineerId,
      description: activity.description,
      timestamp: activity.timestamp,
    };
  }
}
