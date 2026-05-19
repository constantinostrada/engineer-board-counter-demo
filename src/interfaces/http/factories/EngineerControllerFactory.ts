import { EngineerController } from '../controllers/EngineerController';
import { CreateEngineerUseCase } from '@/application/use-cases/CreateEngineerUseCase';
import { GetEngineerByIdUseCase } from '@/application/use-cases/GetEngineerByIdUseCase';
import { GetAllEngineersUseCase } from '@/application/use-cases/GetAllEngineersUseCase';
import { IncrementEngineerCounterUseCase } from '@/application/use-cases/IncrementEngineerCounterUseCase';
import { GetEngineerActivitiesUseCase } from '@/application/use-cases/GetEngineerActivitiesUseCase';
import { PrismaEngineerRepository } from '@/infrastructure/repositories/PrismaEngineerRepository';
import { PrismaActivityRepository } from '@/infrastructure/repositories/PrismaActivityRepository';
import { EngineerDomainService } from '@/domain/services/EngineerDomainService';

/**
 * Engineer Controller Factory
 * Creates and wires up all dependencies for the EngineerController
 * This is where dependency injection happens
 */
export class EngineerControllerFactory {
  private static instance: EngineerController | null = null;

  static create(): EngineerController {
    if (this.instance) {
      return this.instance;
    }

    // Infrastructure layer
    const engineerRepository = new PrismaEngineerRepository();
    const activityRepository = new PrismaActivityRepository();

    // Domain services
    const engineerDomainService = new EngineerDomainService(engineerRepository);

    // Use cases
    const createEngineerUseCase = new CreateEngineerUseCase(
      engineerRepository,
      engineerDomainService
    );
    const getEngineerByIdUseCase = new GetEngineerByIdUseCase(engineerRepository);
    const getAllEngineersUseCase = new GetAllEngineersUseCase(engineerRepository);
    const incrementCounterUseCase = new IncrementEngineerCounterUseCase(
      engineerRepository,
      activityRepository
    );
    const getActivitiesUseCase = new GetEngineerActivitiesUseCase(activityRepository);

    // Controller
    this.instance = new EngineerController(
      createEngineerUseCase,
      getEngineerByIdUseCase,
      getAllEngineersUseCase,
      incrementCounterUseCase,
      getActivitiesUseCase
    );

    return this.instance;
  }
}
