import { NextResponse } from "next/server"
import { getVillagesByDistrictId, getDistrictById, getSortedVillagesByDistrictId } from "@/lib/data"

export const dynamic = "force-dynamic"

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ districtId: string }> }
) {
  try {
    const { districtId } = await params
    const url = new URL(request.url)
    const sort = url.searchParams.get("sort")

    const district = await getDistrictById(districtId, url.origin)
    if (!district) {
      return NextResponse.json(
        {
          status: false,
          statusCode: 404,
          message: `District with ID ${districtId} not found`,
          data: null,
        },
        { status: 404 }
      )
    }

    const villages =
      sort === "name"
        ? await getSortedVillagesByDistrictId(districtId, url.origin)
        : await getVillagesByDistrictId(districtId, url.origin)

    return NextResponse.json(
      {
        status: true,
        statusCode: 200,
        message: `Villages in district ${district.name} retrieved successfully`,
        data: villages,
      },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (error) {
    console.error("Error fetching villages:", error)
    return NextResponse.json(
      {
        status: false,
        statusCode: 500,
        message: "Failed to retrieve villages",
        data: null,
      },
      { status: 500 }
    )
  }
}
