import { Engineer } from '../entities/Engineer';
import { Email } from '../value-objects/Email';

/**
 * Engineer Repository Interface
 * Defines operations for persisting and retrieving engineers
 * Implementation details are in the infrastructure layer
 */
export interface IEngineerRepository {
  /**
   * Find an engineer by their unique ID
   */
  findById(id: string): Promise<Engineer | null>;

  /**
   * Find an engineer by their email address
   */
  findByEmail(email: Email): Promise<Engineer | null>;

  /**
   * Get all engineers
   */
  findAll(): Promise<Engineer[]>;

  /**
   * Save a new or existing engineer
   */
  save(engineer: Engineer): Promise<Engineer>;

  /**
   * Delete an engineer
   */
  delete(id: string): Promise<void>;

  /**
   * Check if an engineer exists with given email
   */
  existsByEmail(email: Email): Promise<boolean>;
}
