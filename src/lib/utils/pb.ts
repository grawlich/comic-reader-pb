// Environment variables
import { API_URL } from '$app/env/public';

// Get file URL
export function getFileURL(collection_id: string, record_id: string, filename: string): string {
  return API_URL + `/api/files/${collection_id}/${record_id}/${filename}`;
};

// Flattens "expand" objects from PocketBase
export function mapResponse(data: Array<Record<string, any>>) {
  return data.map((post: Record<string, any>)=>{
    const expand: Record<string, any> = post?.expand;
    
    delete post?.expand;

    return {
      ...post,
      ...expand
    };
  });
}