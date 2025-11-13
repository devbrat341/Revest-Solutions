export interface ProductDto {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderWithProduct {
  id: number;
  productId: number;
  quantity: number;
  totalPrice: number;
  status: string;
  createdAt: Date;
  product: ProductDto;
}
