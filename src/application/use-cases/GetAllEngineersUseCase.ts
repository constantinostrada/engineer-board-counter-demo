import { Engineer } from '@/domain/entities/Engineer';
import { IEngineerRepository } from '@/domain/repositories/IEngineerRepository';
import { EngineerDTO } from '../dtos/EngineerDTO';

/**
 * Get All Engineers Use Case
 * Retrieves all engineers in the system
 */
export class GetAllEngineersUseCase {
  constructor(private readonly engineerRepository: IEngineerRepository) {}

  async execute(): Promise<EngineerDTO[]> {
    const engineers = await this.engineerRepository.findAll();
    return engineers.map((engineer) => this.toDTO(engineer));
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
