import { Engineer } from '@/domain/entities/Engineer';
import { IEngineerRepository } from '@/domain/repositories/IEngineerRepository';
import { IActivityRepository } from '@/domain/repositories/IActivityRepository';
import { Activity } from '@/domain/entities/Activity';
import { IncrementCounterDTO, EngineerDTO } from '../dtos/EngineerDTO';

/**
 * Increment Engineer Counter Use Case
 * Increments an engineer's counter and optionally logs an activity
 */
export class IncrementEngineerCounterUseCase {
  constructor(
    private readonly engineerRepository: IEngineerRepository,
    private readonly activityRepository: IActivityRepository
  ) {}

  async execute(dto: IncrementCounterDTO, activityDescription?: string): Promise<EngineerDTO> {
    // Find engineer
    const engineer = await this.engineerRepository.findById(dto.engineerId);

    if (!engineer) {
      throw new Error(`Engineer with ID ${dto.engineerId} not found`);
    }

    // Increment counter (business logic in entity)
    engineer.incrementCounter();

    // Log activity if description provided
    if (activityDescription) {
      const activity = Activity.new(engineer.id, activityDescription);
      await this.activityRepository.save(activity);
    }

    // Persist changes
    const updatedEngineer = await this.engineerRepository.save(engineer);

    return this.toDTO(updatedEngineer);
  }

  private toDTO(engineer: Engineer): EngineerDTO {
    return {
      id: engineer.id,
      name: engineer.name,
      email: engineer.email.value,
      counter: engineer.counter,
      createdAt: engineer.createdAt,
      updatedAt: engineer.updatedAt,
    };
  }
}
