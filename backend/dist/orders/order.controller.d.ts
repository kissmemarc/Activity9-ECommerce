import { OrderService } from './order.service';
import { CheckoutDto } from '../dto';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    checkout(checkoutDto: CheckoutDto): Promise<import("./order.entity").Order>;
    getOrders(email?: string): Promise<import("./order.entity").Order[]>;
    getOrder(id: string): Promise<import("./order.entity").Order>;
    updateStatus(id: string, body: {
        status: string;
    }): Promise<import("./order.entity").Order>;
}
