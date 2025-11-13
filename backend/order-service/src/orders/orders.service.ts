import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { CreateOrderDto } from '../dto/create-order.dto';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { OrderWithProduct } from '../dto/order-response.dto';
import { ProductClientService } from '../services/product-client.service';
import { PaginatedResponseDto } from '../dto/pagination.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly productClientService: ProductClientService,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<OrderWithProduct> {
    try {
      // Fetch product details from Product Service
      const product = await this.productClientService.getProduct(
        createOrderDto.productId,
      );

      // Check stock availability
      if (product.stock < createOrderDto.quantity) {
        throw new BadRequestException(
          `Insufficient stock. Available: ${product.stock}, Requested: ${createOrderDto.quantity}`,
        );
      }

      // Calculate total price
      const totalPrice = product.price * createOrderDto.quantity;

      // Create order
      const order = this.orderRepository.create({
        productId: createOrderDto.productId,
        quantity: createOrderDto.quantity,
        totalPrice,
      });

      const savedOrder = await this.orderRepository.save(order);

      // Return order with product details
      return {
        ...savedOrder,
        product,
      };
    } catch (error) {
      if (error.response?.status === 404) {
        throw new NotFoundException(
          `Product with ID ${createOrderDto.productId} not found`,
        );
      }
      throw error;
    }
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
  ): Promise<PaginatedResponseDto<OrderWithProduct>> {
    const skip = (page - 1) * limit;

    const [orders, total] = await this.orderRepository.findAndCount({
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    // Fetch product details for each order
    const ordersWithProducts = await Promise.all(
      orders.map(async (order) => {
        try {
          const product = await this.productClientService.getProduct(
            order.productId,
          );
          return {
            ...order,
            product,
          };
        } catch (error) {
          // If product not found, return order with null product
          return {
            ...order,
            product: null,
          };
        }
      }),
    );

    return new PaginatedResponseDto(ordersWithProducts, total, page, limit);
  }

  async findOne(id: number): Promise<OrderWithProduct> {
    const order = await this.orderRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    try {
      const product = await this.productClientService.getProduct(
        order.productId,
      );
      return {
        ...order,
        product,
      };
    } catch (error) {
      // If product not found, return order with null product
      return {
        ...order,
        product: null,
      };
    }
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    Object.assign(order, updateOrderDto);
    return await this.orderRepository.save(order);
  }

  async remove(id: number): Promise<void> {
    const order = await this.orderRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    await this.orderRepository.remove(order);
  }
}
