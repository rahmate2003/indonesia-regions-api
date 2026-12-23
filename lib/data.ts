import fs from "fs"
import path from "path"
import { parse } from "csv-parse/sync"
import { getCloudflareContext } from "@opennextjs/cloudflare"

export interface Province {
  id: string
  name: string
}

export interface City {
  id: string
  provinceId: string
  name: string
}

export interface District {
  id: string
  cityId: string
  name: string
}

export interface Village {
  id: string
  districtId: string
  name: string
}

async function readCSV<T>(fileName: string, origin?: string): Promise<T[]> {
  let fileContent: string | null = null

  // 1. Cloudflare Workers Static Assets binding (fast in-process fetch)
  try {
    const { env } = await getCloudflareContext({ async: true })
    if (env?.ASSETS) {
      const res = await env.ASSETS.fetch(new Request(`https://assets.local/data/${fileName}`))
      if (res.ok) {
        fileContent = await res.text()
      }
    }
  } catch {
    // Fallback when running outside Cloudflare Workers (local dev / Node / Vercel)
  }

  // 2. Local filesystem fallback
  if (!fileContent) {
    try {
      const fullPath = path.join(process.cwd(), "public", "data", fileName)
      if (fs.existsSync(fullPath)) {
        fileContent = fs.readFileSync(fullPath, "utf8")
      }
    } catch {
      // Ignore fs errors in restricted runtimes
    }
  }

  // 3. HTTP fallback via request origin
  if (!fileContent && origin) {
    const res = await fetch(`${origin}/data/${fileName}`)
    if (res.ok) {
      fileContent = await res.text()
    }
  }

  if (!fileContent) {
    throw new Error(`Unable to load dataset: ${fileName}`)
  }

  return parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
  }) as T[]
}

let provincesCache: Province[] | null = null
let citiesCache: City[] | null = null
let districtsCache: District[] | null = null
let villagesCache: Village[] | null = null

export async function getProvinces(origin?: string): Promise<Province[]> {
  if (!provincesCache) {
    provincesCache = await readCSV<Province>("provinces.csv", origin)
  }
  return provincesCache
}

export async function getSortedProvincesByName(origin?: string): Promise<Province[]> {
  const provinces = await getProvinces(origin)
  return [...provinces].sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "id")
  )
}

export async function getCities(origin?: string): Promise<City[]> {
  if (!citiesCache) {
    citiesCache = await readCSV<City>("cities.csv", origin)
  }
  return citiesCache
}

export async function getCitiesByProvinceId(provinceId: string, origin?: string): Promise<City[]> {
  const cities = await getCities(origin)
  return cities.filter((city) => city.provinceId === provinceId)
}

export async function getSortedCitiesByProvinceId(provinceId: string, origin?: string): Promise<City[]> {
  const cities = await getCitiesByProvinceId(provinceId, origin)
  return [...cities].sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "id")
  )
}

export async function getDistricts(origin?: string): Promise<District[]> {
  if (!districtsCache) {
    districtsCache = await readCSV<District>("districts.csv", origin)
  }
  return districtsCache
}

export async function getDistrictsByCityId(cityId: string, origin?: string): Promise<District[]> {
  const districts = await getDistricts(origin)
  return districts.filter((district) => district.cityId === cityId)
}

export async function getSortedDistrictsByCityId(cityId: string, origin?: string): Promise<District[]> {
  const districts = await getDistrictsByCityId(cityId, origin)
  return [...districts].sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "id")
  )
}

export async function getVillages(origin?: string): Promise<Village[]> {
  if (!villagesCache) {
    villagesCache = await readCSV<Village>("villages.csv", origin)
  }
  return villagesCache
}

export async function getVillagesByDistrictId(districtId: string, origin?: string): Promise<Village[]> {
  const villages = await getVillages(origin)
  return villages.filter((village) => village.districtId === districtId)
}

export async function getSortedVillagesByDistrictId(districtId: string, origin?: string): Promise<Village[]> {
  const villages = await getVillagesByDistrictId(districtId, origin)
  return [...villages].sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "id")
  )
}

export async function getProvinceById(id: string, origin?: string): Promise<Province | undefined> {
  const provinces = await getProvinces(origin)
  return provinces.find((province) => province.id === id)
}

export async function getCityById(cityId: string, origin?: string): Promise<City | undefined> {
  const cities = await getCities(origin)
  return cities.find((city) => city.id === cityId)
}

export async function getDistrictById(id: string, origin?: string): Promise<District | undefined> {
  const districts = await getDistricts(origin)
  return districts.find((district) => district.id === id)
}

export async function getVillageById(id: string, origin?: string): Promise<Village | undefined> {
  const villages = await getVillages(origin)
  return villages.find((village) => village.id === id)
}
