import { NextRequest, NextResponse } from 'next/server';
import { EngineerControllerFactory } from '@/interfaces/http/factories/EngineerControllerFactory';
import { incrementCounterSchema } from '@/interfaces/http/validation/EngineerValidation';

/**
 * POST /api/engineers/[id]/increment
 * Increment engineer counter
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json().catch(() => ({}));

    // Validate input
    const validatedData = incrementCounterSchema.parse(body);

    const controller = EngineerControllerFactory.create();
    const result = await controller.incrementCounter(
      params.id,
      validatedData.activityDescription
    );

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 400 }
    );
  }
}
