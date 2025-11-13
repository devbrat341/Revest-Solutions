import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ProductDto } from '../dto/order-response.dto';

@Injectable()
export class ProductClientService {
  private readonly logger = new Logger(ProductClientService.name);
  private readonly productServiceUrl: string;

  constructor(private readonly httpService: HttpService) {
    this.productServiceUrl =
      process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';
  }

  async getProduct(productId: number): Promise<ProductDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<ProductDto>(
          `${this.productServiceUrl}/products/${productId}`,
        ),
      );
      return response.data;
    } catch (error) {
      this.logger.error(
        `Failed to fetch product ${productId}: ${error.message}`,
      );
      throw error;
    }
  }

  async getAllProducts(): Promise<ProductDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<ProductDto[]>(
          `${this.productServiceUrl}/products`,
        ),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to fetch products: ${error.message}`);
      throw error;
    }
  }
}
