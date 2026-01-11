import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartService } from '../cart/cart.service';
import { ProductService } from '../products/product.service';
import { CheckoutDto } from '../dto';
export declare class OrderService {
    private orderRepository;
    private orderItemRepository;
    private cartService;
    private productService;
    constructor(orderRepository: Repository<Order>, orderItemRepository: Repository<OrderItem>, cartService: CartService, productService: ProductService);
    checkout(checkoutDto: CheckoutDto): Promise<Order>;
    getOrders(): Promise<Order[]>;
    getOrder(id: string): Promise<Order>;
    getOrderByEmail(email: string): Promise<Order[]>;
    updateOrderStatus(id: string, status: string): Promise<Order>;
}
