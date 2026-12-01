// Types
import type { ServerLoadEvent } from '@sveltejs/kit';

// Environment variables
import { API_URL } from '$app/env/public';

// Get file URL
export function getFileURL(
  collection_id: string,
  record_id: string,
  filename: string
): string {
  return API_URL + `/api/files/${collection_id}/${record_id}/${filename}`
};

// Flattens "expand" objects from PocketBase
export function mapResponse(data: Array<Record<string, any>>) {
  return data.map((record: Record<string, any>)=>{
    const expand: Record<string, any> = record?.expand
    
    delete record?.expand
    delete record.collectionId
    delete record.collectionName

    return {
      ...record,
      ...expand
    }
  })
}

// Returns a flat map of expanded data
export async function getFullList(
  event: ServerLoadEvent,
  collection: string,
  sort?: string,
  expand?: string
) {
  // Comics Series
  let response = await event?.locals?.db.collection(collection).getFullList({
    sort,
    expand
  })

  const transformedResponse = mapResponse(response)

  return transformedResponse
}

export function serializeNonPOJOs(obj: Record<string, string>) {
  return structuredClone(obj)
}

export function stringifyTranslations(obj: Record<string, string>) {
  if (typeof obj != "object") return undefined
  return JSON.stringify(obj, (key, value) =>
    value === "" ? undefined : value
  );
}