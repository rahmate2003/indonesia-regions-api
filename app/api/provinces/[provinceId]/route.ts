import { NextResponse } from "next/server"
import { getProvinceById } from "@/lib/data"

export const dynamic = "force-dynamic"

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ provinceId: string }> }
) {
  try {
    const { provinceId } = await params
    const url = new URL(request.url)

    const province = await getProvinceById(provinceId, url.origin)
    if (!province) {
      return NextResponse.json(
        {
          status: false,
          statusCode: 404,
          message: `Province with ID ${provinceId} not found`,
          data: null,
        },
        { status: 404 }
      )
    }

    return NextResponse.json(
      {
        status: true,
        statusCode: 200,
        message: "Province retrieved successfully",
        data: province,
      },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (error) {
    console.error("Error fetching province:", error)
    return NextResponse.json(
      {
        status: false,
        statusCode: 500,
        message: "Failed to retrieve province",
        data: null,
      },
      { status: 500 }
    )
  }
}
