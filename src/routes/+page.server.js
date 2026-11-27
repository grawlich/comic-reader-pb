import { mapResponse } from '#lib/utils/pb.js';

export const load = async ({ locals }) => {
  try {
    let response = await locals?.db.collection("comics").getFullList({
      sort: '-date_published',
      expand: 'type'
    });

    const transformedRes = mapResponse(response);

    return { posts: transformedRes };
  } catch (error) {
    console.error(error);
  }
};