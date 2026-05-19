import { IActivityRepository } from '@/domain/repositories/IActivityRepository';
import { Activity } from '@/domain/entities/Activity';
import { prisma } from '../database/prisma';
import { Activity as PrismaActivity } from '@prisma/client';

/**
 * Prisma Activity Repository Implementation
 * Maps between Prisma models and domain entities
 */
export class PrismaActivityRepository implements IActivityRepository {
  async findById(id: string): Promise<Activity | null> {
    const activity = await prisma.activity.findUnique({
      where: { id },
    });

    if (!activity) {
      return null;
    }

    return this.toDomain(activity);
  }

  async findByEngineerId(engineerId: string): Promise<Activity[]> {
    const activities = await prisma.activity.findMany({
      where: { engineerId },
      orderBy: { timestamp: 'desc' },
    });

    return activities.map((activity) => this.toDomain(activity));
  }

  async save(activity: Activity): Promise<Activity> {
    const data = {
      engineerId: activity.engineerId,
      description: activity.description,
      timestamp: activity.timestamp,
    };

    let saved: PrismaActivity;

    if (activity.id) {
      // Update existing
      saved = await prisma.activity.update({
        where: { id: activity.id },
        data,
      });
    } else {
      // Create new
      saved = await prisma.activity.create({
        data,
      });
    }

    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await prisma.activity.delete({
      where: { id },
    });
  }

  private toDomain(prismaActivity: PrismaActivity): Activity {
    return Activity.create({
      id: prismaActivity.id,
      engineerId: prismaActivity.engineerId,
      description: prismaActivity.description,
      timestamp: prismaActivity.timestamp,
    });
  }
}
