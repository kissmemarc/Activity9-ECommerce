import { CartService } from './cart.service';
import { AddToCartDto } from '../dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    addToCart(sessionId: string, productId: string, addToCartDto: AddToCartDto): Promise<import("./cart-item.entity").CartItem>;
    getCart(sessionId: string): Promise<import("./cart-item.entity").CartItem[]>;
    removeFromCart(itemId: string): Promise<void>;
    clearCart(sessionId: string): Promise<void>;
    updateQuantity(itemId: string, body: {
        quantity: number;
    }): Promise<import("./cart-item.entity").CartItem>;
}
