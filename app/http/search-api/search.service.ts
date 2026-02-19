import { AppHttpService } from "..";

class SearchService extends AppHttpService {
  constructor() {
    super({});
  }

  async unifiedSearch(
    query: string,
    categoryId: string,
    type: string,
    longitude?: number,
    latitude?: number
  ) {
    const queryParams: any = {
      query,
      type,
    };

    // Only add categoryId if it's provided
    if (categoryId) {
      queryParams.category = categoryId;
    }

    // Only add location if both coordinates are provided
    if (longitude !== undefined && latitude !== undefined) {
      queryParams.longitude = longitude;
      queryParams.latitude = latitude;
    }

    return await this.SendRequest<{}>({
      method: "get",
      path: "/unified-search",
      query: queryParams,
    });
  }
}

export default new SearchService();