import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProxyService {
  constructor(private readonly httpService: HttpService) {}

  async forwardRequest(
    targetUrl: string,
    method: string,
    path: string,
    body?: any,
    headers?: any,
    query?: any,
  ) {
    // Convert query parameters to proper types
    const processedQuery = query ? { ...query } : {};
    if (processedQuery.page) {
      processedQuery.page = parseInt(processedQuery.page);
    }
    if (processedQuery.limit) {
      processedQuery.limit = parseInt(processedQuery.limit);
    }

    const config: AxiosRequestConfig = {
      method: method as any,
      url: `${targetUrl}${path}`,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      params: processedQuery,
    };

    if (body && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
      config.data = body;
    }

    try {
      const response = await firstValueFrom(this.httpService.request(config));
      return response.data;
    } catch (error) {
      if (error.response) {
        throw {
          status: error.response.status,
          message: error.response.data?.message || 'Service error',
          data: error.response.data,
        };
      }
      throw {
        status: 500,
        message: 'Internal server error',
      };
    }
  }
}
