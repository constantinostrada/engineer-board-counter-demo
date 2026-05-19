import { Activity } from '../entities/Activity';

/**
 * Activity Repository Interface
 * Defines operations for persisting and retrieving activities
 */
export interface IActivityRepository {
  /**
   * Find an activity by its ID
   */
  findById(id: string): Promise<Activity | null>;

  /**
   * Find all activities for a specific engineer
   */
  findByEngineerId(engineerId: string): Promise<Activity[]>;

  /**
   * Save a new activity
   */
  save(activity: Activity): Promise<Activity>;

  /**
   * Delete an activity
   */
  delete(id: string): Promise<void>;
}
