import { CreateEngineerUseCase } from '@/application/use-cases/CreateEngineerUseCase';
import { GetEngineerByIdUseCase } from '@/application/use-cases/GetEngineerByIdUseCase';
import { GetAllEngineersUseCase } from '@/application/use-cases/GetAllEngineersUseCase';
import { IncrementEngineerCounterUseCase } from '@/application/use-cases/IncrementEngineerCounterUseCase';
import { GetEngineerActivitiesUseCase } from '@/application/use-cases/GetEngineerActivitiesUseCase';
import { CreateEngineerDTO } from '@/application/dtos/EngineerDTO';

/**
 * Engineer Controller
 * Handles HTTP requests related to engineers
 * Thin layer that delegates to use cases
 */
export class EngineerController {
  constructor(
    private readonly createEngineerUseCase: CreateEngineerUseCase,
    private readonly getEngineerByIdUseCase: GetEngineerByIdUseCase,
    private readonly getAllEngineersUseCase: GetAllEngineersUseCase,
    private readonly incrementCounterUseCase: IncrementEngineerCounterUseCase,
    private readonly getActivitiesUseCase: GetEngineerActivitiesUseCase
  ) {}

  async create(dto: CreateEngineerDTO) {
    try {
      const engineer = await this.createEngineerUseCase.execute(dto);
      return {
        success: true,
        data: engineer,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getById(id: string) {
    try {
      const engineer = await this.getEngineerByIdUseCase.execute(id);

      if (!engineer) {
        throw new Error('Engineer not found');
      }

      return {
        success: true,
        data: engineer,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getAll() {
    try {
      const engineers = await this.getAllEngineersUseCase.execute();
      return {
        success: true,
        data: engineers,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async incrementCounter(id: string, activityDescription?: string) {
    try {
      const engineer = await this.incrementCounterUseCase.execute(
        { engineerId: id },
        activityDescription
      );
      return {
        success: true,
        data: engineer,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getActivities(id: string) {
    try {
      const activities = await this.getActivitiesUseCase.execute(id);
      return {
        success: true,
        data: activities,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private handleError(error: unknown): Error {
    if (error instanceof Error) {
      return error;
    }
    return new Error('An unknown error occurred');
  }
}
