import { NextResponse } from "next/server"
import { getCitiesByProvinceId, getProvinceById, getSortedCitiesByProvinceId } from "@/lib/data"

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
    const sort = url.searchParams.get("sort")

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

    const cities =
      sort === "name"
        ? await getSortedCitiesByProvinceId(provinceId, url.origin)
        : await getCitiesByProvinceId(provinceId, url.origin)

    return NextResponse.json(
      {
        status: true,
        statusCode: 200,
        message: `Cities in province ${province.name} retrieved successfully`,
        data: cities,
      },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (error) {
    console.error("Error fetching cities:", error)
    return NextResponse.json(
      {
        status: false,
        statusCode: 500,
        message: "Failed to retrieve cities",
        data: null,
      },
      { status: 500 }
    )
  }
}
