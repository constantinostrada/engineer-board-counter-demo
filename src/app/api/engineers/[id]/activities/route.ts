import { NextRequest, NextResponse } from 'next/server';
import { EngineerControllerFactory } from '@/interfaces/http/factories/EngineerControllerFactory';

/**
 * GET /api/engineers/[id]/activities
 * Get all activities for an engineer
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const controller = EngineerControllerFactory.create();
    const result = await controller.getActivities(params.id);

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
