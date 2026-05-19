import { NextRequest, NextResponse } from 'next/server';
import { EngineerControllerFactory } from '@/interfaces/http/factories/EngineerControllerFactory';

/**
 * GET /api/engineers/[id]
 * Get engineer by ID
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const controller = EngineerControllerFactory.create();
    const result = await controller.getById(params.id);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof Error && error.message === 'Engineer not found') {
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
      { status: 500 }
    );
  }
}
