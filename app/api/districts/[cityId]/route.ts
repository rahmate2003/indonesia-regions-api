import { NextResponse } from "next/server"
import { getDistrictsByCityId, getCityById, getSortedDistrictsByCityId } from "@/lib/data"

export const dynamic = "force-dynamic"

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ cityId: string }> }
) {
  try {
    const { cityId } = await params
    const url = new URL(request.url)
    const sort = url.searchParams.get("sort")

    const city = await getCityById(cityId, url.origin)
    if (!city) {
      return NextResponse.json(
        {
          status: false,
          statusCode: 404,
          message: `City with ID ${cityId} not found`,
          data: null,
        },
        { status: 404 }
      )
    }

    const districts =
      sort === "name"
        ? await getSortedDistrictsByCityId(cityId, url.origin)
        : await getDistrictsByCityId(cityId, url.origin)

    return NextResponse.json(
      {
        status: true,
        statusCode: 200,
        message: `Districts in city ${city.name} retrieved successfully`,
        data: districts,
      },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (error) {
    console.error("Error fetching districts:", error)
    return NextResponse.json(
      {
        status: false,
        statusCode: 500,
        message: "Failed to retrieve districts",
        data: null,
      },
      { status: 500 }
    )
  }
}
