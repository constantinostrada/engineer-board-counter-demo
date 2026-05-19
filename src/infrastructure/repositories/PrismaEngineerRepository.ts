import { IEngineerRepository } from '@/domain/repositories/IEngineerRepository';
import { Engineer } from '@/domain/entities/Engineer';
import { Email } from '@/domain/value-objects/Email';
import { prisma } from '../database/prisma';
import { Engineer as PrismaEngineer } from '@prisma/client';

/**
 * Prisma Engineer Repository Implementation
 * Maps between Prisma models and domain entities
 */
export class PrismaEngineerRepository implements IEngineerRepository {
  async findById(id: string): Promise<Engineer | null> {
    const engineer = await prisma.engineer.findUnique({
      where: { id },
    });

    if (!engineer) {
      return null;
    }

    return this.toDomain(engineer);
  }

  async findByEmail(email: Email): Promise<Engineer | null> {
    const engineer = await prisma.engineer.findUnique({
      where: { email: email.value },
    });

    if (!engineer) {
      return null;
    }

    return this.toDomain(engineer);
  }

  async findAll(): Promise<Engineer[]> {
    const engineers = await prisma.engineer.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return engineers.map((engineer) => this.toDomain(engineer));
  }

  async save(engineer: Engineer): Promise<Engineer> {
    const data = {
      name: engineer.name,
      email: engineer.email.value,
      counter: engineer.counter,
      updatedAt: engineer.updatedAt,
    };

    let saved: PrismaEngineer;

    if (engineer.id) {
      // Update existing
      saved = await prisma.engineer.update({
        where: { id: engineer.id },
        data,
      });
    } else {
      // Create new
      saved = await prisma.engineer.create({
        data: {
          ...data,
          createdAt: engineer.createdAt,
        },
      });
    }

    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await prisma.engineer.delete({
      where: { id },
    });
  }

  async existsByEmail(email: Email): Promise<boolean> {
    const count = await prisma.engineer.count({
      where: { email: email.value },
    });

    return count > 0;
  }

  private toDomain(prismaEngineer: PrismaEngineer): Engineer {
    return Engineer.create({
      id: prismaEngineer.id,
      name: prismaEngineer.name,
      email: Email.create(prismaEngineer.email),
      counter: prismaEngineer.counter,
      createdAt: prismaEngineer.createdAt,
      updatedAt: prismaEngineer.updatedAt,
    });
  }
}
