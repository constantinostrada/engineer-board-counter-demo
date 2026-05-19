import { NextRequest, NextResponse } from 'next/server';
import { EngineerControllerFactory } from '@/interfaces/http/factories/EngineerControllerFactory';
import { createEngineerSchema } from '@/interfaces/http/validation/EngineerValidation';

/**
 * GET /api/engineers
 * List all engineers
 */
export async function GET() {
  try {
    const controller = EngineerControllerFactory.create();
    const result = await controller.getAll();

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/engineers
 * Create a new engineer
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = createEngineerSchema.parse(body);

    const controller = EngineerControllerFactory.create();
    const result = await controller.create(validatedData);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Unknown error',
      },
      { status: 500 }
    );
  }
}
