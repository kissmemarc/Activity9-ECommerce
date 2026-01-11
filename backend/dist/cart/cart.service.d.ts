import { Repository } from 'typeorm';
import { CartItem } from './cart-item.entity';
import { ProductService } from '../products/product.service';
import { AddToCartDto } from '../dto';
export declare class CartService {
    private cartItemRepository;
    private productService;
    constructor(cartItemRepository: Repository<CartItem>, productService: ProductService);
    addToCart(sessionId: string, productId: string, addToCartDto: AddToCartDto): Promise<CartItem>;
    getCart(sessionId: string): Promise<CartItem[]>;
    removeFromCart(cartItemId: string): Promise<void>;
    clearCart(sessionId: string): Promise<void>;
    updateQuantity(cartItemId: string, quantity: number): Promise<CartItem>;
}
