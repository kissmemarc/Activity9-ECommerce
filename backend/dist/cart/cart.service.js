"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cart_item_entity_1 = require("./cart-item.entity");
const product_service_1 = require("../products/product.service");
let CartService = class CartService {
    constructor(cartItemRepository, productService) {
        this.cartItemRepository = cartItemRepository;
        this.productService = productService;
    }
    async addToCart(sessionId, productId, addToCartDto) {
        const product = await this.productService.findOne(productId);
        if (!product)
            throw new common_1.BadRequestException('Product not found');
        if (product.stock < addToCartDto.quantity) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        const existingItem = await this.cartItemRepository.findOne({
            where: { sessionId, productId },
        });
        if (existingItem) {
            existingItem.quantity += addToCartDto.quantity;
            return this.cartItemRepository.save(existingItem);
        }
        const cartItem = this.cartItemRepository.create({
            sessionId,
            productId,
            quantity: addToCartDto.quantity,
        });
        return this.cartItemRepository.save(cartItem);
    }
    async getCart(sessionId) {
        return this.cartItemRepository.find({
            where: { sessionId },
            relations: ['product'],
        });
    }
    async removeFromCart(cartItemId) {
        await this.cartItemRepository.delete(cartItemId);
    }
    async clearCart(sessionId) {
        await this.cartItemRepository.delete({ sessionId });
    }
    async updateQuantity(cartItemId, quantity) {
        await this.cartItemRepository.update(cartItemId, { quantity });
        return this.cartItemRepository.findOne({ where: { id: cartItemId } });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cart_item_entity_1.CartItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        product_service_1.ProductService])
], CartService);
//# sourceMappingURL=cart.service.js.map