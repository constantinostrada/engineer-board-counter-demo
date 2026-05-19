import { Engineer } from '@/domain/entities/Engineer';
import { Email } from '@/domain/value-objects/Email';
import { IEngineerRepository } from '@/domain/repositories/IEngineerRepository';
import { EngineerDomainService } from '@/domain/services/EngineerDomainService';
import { CreateEngineerDTO, EngineerDTO } from '../dtos/EngineerDTO';

/**
 * Create Engineer Use Case
 * Handles the creation of a new engineer in the system
 */
export class CreateEngineerUseCase {
  constructor(
    private readonly engineerRepository: IEngineerRepository,
    private readonly engineerDomainService: EngineerDomainService
  ) {}

  async execute(dto: CreateEngineerDTO): Promise<EngineerDTO> {
    // Create value object
    const email = Email.create(dto.email);

    // Validate business rules
    await this.engineerDomainService.validateEngineerCreation(dto.name, email);

    // Create entity
    const engineer = Engineer.new(dto.name, email);

    // Persist
    const savedEngineer = await this.engineerRepository.save(engineer);

    // Return DTO
    return this.toDTO(savedEngineer);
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
