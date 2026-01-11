import { CartItem } from '../cart/cart-item.entity';
import { OrderItem } from '../orders/order-item.entity';
export declare class Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    cartItems: CartItem[];
    orderItems: OrderItem[];
    createdAt: Date;
}
