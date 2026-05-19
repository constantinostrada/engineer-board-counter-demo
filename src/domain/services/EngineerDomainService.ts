import { Engineer } from '../entities/Engineer';
import { IEngineerRepository } from '../repositories/IEngineerRepository';
import { Email } from '../value-objects/Email';

/**
 * Engineer Domain Service
 * Contains domain logic that doesn't naturally fit within a single entity
 */
export class EngineerDomainService {
  constructor(private readonly engineerRepository: IEngineerRepository) {}

  /**
   * Check if email is available for use
   * Business rule: Email must be unique across all engineers
   */
  async isEmailAvailable(email: Email, excludeEngineerId?: string): Promise<boolean> {
    const existingEngineer = await this.engineerRepository.findByEmail(email);
    
    if (!existingEngineer) {
      return true;
    }

    // Email is available if it belongs to the engineer we're updating
    if (excludeEngineerId && existingEngineer.id === excludeEngineerId) {
      return true;
    }

    return false;
  }

  /**
   * Validate that an engineer can be created
   */
  async validateEngineerCreation(name: string, email: Email): Promise<void> {
    const isAvailable = await this.isEmailAvailable(email);
    
    if (!isAvailable) {
      throw new Error('Email is already in use by another engineer');
    }

    // Additional business rules can be added here
  }
}
