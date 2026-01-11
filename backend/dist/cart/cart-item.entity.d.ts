import { Product } from '../products/product.entity';
export declare class CartItem {
    id: string;
    sessionId: string;
    product: Product;
    productId: string;
    quantity: number;
    createdAt: Date;
}
