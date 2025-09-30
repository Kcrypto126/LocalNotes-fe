/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios"
import type {
  AxiosInstance,
  AxiosResponse,
  CreateAxiosDefaults,
} from "axios";
import { Environment } from "../utils/config/environment.config";
import SessionManager, { SessionManagerKeys } from "~/utils/config/SessionManager";
type HttpServiceConstructorParams = CreateAxiosDefaults<any>;

type HttpServiceParams<DTO, DQO> = {
  path: string;
  method: "post" | "get" | "delete" | "put" | "patch";
  body?: DTO;
  query?: DQO;
  options?: {
    handleError?: boolean;
    throwError?: boolean;
  };
};

export type HttpServiceResolverError = {
  messsage: string;
  statusCode: number;
};

export type HttpServiceResolverData<T = null> = {
  data: T;
  message: string;
};

export type HttpServiceResolverDTO<T> = Promise<{
  data: HttpServiceResolverData<T> | null;
  error: HttpServiceResolverError | null;
}>;

export class HttpService {
  protected axiosInstance: () => AxiosInstance;

  constructor(params: () => HttpServiceConstructorParams) {
    this.axiosInstance = () => {
      const instance = axios.create(params());

      instance.interceptors.request.use((config) => {
        // emitPageLoadStart();
        return config;
      });

      instance.interceptors.response.use(
        (config) => {
        //   emitPageLoadEnd();
          return config;
        },
        (error) => {
        //   emitPageLoadEnd();
          return Promise.reject(error);
        }
      );

      return instance;
    };
  }

  private async resolver<T>(
    fn: Promise<AxiosResponse>
  ): HttpServiceResolverDTO<T> {
    let data: HttpServiceResolverData<T> | null = null;
    let error: null | HttpServiceResolverError = null;

    try {
      const { data: apiResponse } = await fn;
      data = apiResponse;
    } catch (_error: any) {
    //   emitPageLoadEnd();
      error = _error.response?.data || {
        message: _error.message,
        statusCode: 400,
      };
    }
    return { data, error };
  }

  protected async SendRequest<
    DAO,
    DTO = Record<any, any>,
    DQO = Record<any, any>,
  >(params: HttpServiceParams<DTO, DQO>) {
    const response = await this.resolver<DAO>(
      this.axiosInstance()[params.method](
        params.path,
        params.body ? params.body : ({ params: params.query || {} } as any),
        params.body && params.query ? { params: params.query } : {}
      )
    );

    if (response.error && params.options?.throwError) {
      throw response.error;
    }

    return response;
  }
}

/**
 * 🔹 Token-aware service (adds Authorization header from SessionManager)
 */
class AppHttpService extends HttpService {
  constructor(params: HttpServiceConstructorParams) {
    // const url = new URL(window.location.href);
    super(() => ({
      ...params,
      baseURL: `${Environment.API_BASE_URL}${params.baseURL || ""}`,
      headers: {
        ...params.headers,
        Authorization: `Token ${SessionManager.Get(SessionManagerKeys.ACCESS_TOKEN)}`,
        // "X-SEClient-Host": url.protocol + "//" + url.host,
        // "ngrok-skip-browser-warning": "yes",
      },
    }));
  }
}


class PublicHttpService extends HttpService {
  constructor(params: HttpServiceConstructorParams) {
    super(() => ({
      ...params,
      baseURL: `${Environment.API_BASE_URL}${params.baseURL || ""}`,
      headers: {
        ...params.headers,
      },
    }));
  }
}

export {PublicHttpService, AppHttpService}
