import { NextResponse } from "next/server"
import { getProvinces, getSortedProvincesByName } from "@/lib/data"

export const dynamic = "force-dynamic"

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const sort = url.searchParams.get("sort")

    const provinces =
      sort === "name"
        ? await getSortedProvincesByName(url.origin)
        : await getProvinces(url.origin)

    return NextResponse.json(
      {
        status: true,
        statusCode: 200,
        message: "Provinces retrieved successfully",
        data: provinces,
      },
      { status: 200, headers: CORS_HEADERS }
    )
  } catch (error) {
    console.error("Error fetching provinces:", error)
    return NextResponse.json(
      {
        status: false,
        statusCode: 500,
        message: "Failed to retrieve provinces",
        data: null,
      },
      { status: 500 }
    )
  }
}
