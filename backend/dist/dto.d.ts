export declare class CreateProductDto {
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
}
export declare class AddToCartDto {
    quantity: number;
}
export declare class CheckoutDto {
    customerName: string;
    customerEmail: string;
    sessionId: string;
}
