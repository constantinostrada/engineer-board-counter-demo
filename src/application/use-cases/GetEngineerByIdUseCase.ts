import { Engineer } from '@/domain/entities/Engineer';
import { IEngineerRepository } from '@/domain/repositories/IEngineerRepository';
import { EngineerDTO } from '../dtos/EngineerDTO';

/**
 * Get Engineer By ID Use Case
 * Retrieves a specific engineer by their ID
 */
export class GetEngineerByIdUseCase {
  constructor(private readonly engineerRepository: IEngineerRepository) {}

  async execute(id: string): Promise<EngineerDTO | null> {
    const engineer = await this.engineerRepository.findById(id);

    if (!engineer) {
      return null;
    }

    return this.toDTO(engineer);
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
