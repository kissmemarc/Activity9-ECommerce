import { OrderItem } from './order-item.entity';
export declare class Order {
    id: string;
    customerEmail: string;
    customerName: string;
    totalPrice: number;
    status: string;
    items: OrderItem[];
    createdAt: Date;
}
