import { Controller, All, Req, Res, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';
import { ProxyService } from './proxy.service';

@Controller()
export class ProxyController {
  private readonly userServiceUrl: string;
  private readonly productServiceUrl: string;
  private readonly orderServiceUrl: string;

  constructor(private readonly proxyService: ProxyService) {
    this.userServiceUrl = process.env.USER_SERVICE_URL || 'http://localhost:3002';
    this.productServiceUrl = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3003';
    this.orderServiceUrl = process.env.ORDER_SERVICE_URL || 'http://localhost:3004';
  }

  @All('users/*')
  async proxyUsers(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.userServiceUrl);
  }

  @All('users')
  async proxyUsersBase(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.userServiceUrl);
  }

  @All('auth/*')
  async proxyAuth(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.userServiceUrl);
  }

  @All('auth')
  async proxyAuthBase(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.userServiceUrl);
  }

  @All('products/*')
  async proxyProducts(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.productServiceUrl);
  }

  @All('products')
  async proxyProductsBase(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.productServiceUrl);
  }

  @All('orders/*')
  async proxyOrders(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.orderServiceUrl);
  }

  @All('orders')
  async proxyOrdersBase(@Req() req: Request, @Res() res: Response) {
    return this.handleRequest(req, res, this.orderServiceUrl);
  }

  private async handleRequest(req: Request, res: Response, targetUrl: string) {
    try {
      const path = req.url;
      const method = req.method;
      const body = req.body;
      const headers = req.headers;
      const query = req.query;

      const result = await this.proxyService.forwardRequest(
        targetUrl,
        method,
        path,
        body,
        headers,
        query,
      );

      return res.json(result);
    } catch (error) {
      const status = error.status || 500;
      const message = error.message || 'Internal server error';
      return res.status(status).json({
        statusCode: status,
        message: message,
        data: error.data,
      });
    }
  }
}
