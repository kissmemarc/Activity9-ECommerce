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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./order.entity");
const order_item_entity_1 = require("./order-item.entity");
const cart_service_1 = require("../cart/cart.service");
const product_service_1 = require("../products/product.service");
let OrderService = class OrderService {
    constructor(orderRepository, orderItemRepository, cartService, productService) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartService = cartService;
        this.productService = productService;
    }
    async checkout(checkoutDto) {
        const cartItems = await this.cartService.getCart(checkoutDto.sessionId);
        if (cartItems.length === 0) {
            throw new common_1.BadRequestException('Cart is empty');
        }
        let totalPrice = 0;
        const orderItems = [];
        for (const cartItem of cartItems) {
            const product = await this.productService.findOne(cartItem.productId);
            if (product.stock < cartItem.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for ${product.name}`);
            }
            const itemTotal = parseFloat(product.price.toString()) * cartItem.quantity;
            totalPrice += itemTotal;
            const orderItem = this.orderItemRepository.create({
                productId: product.id,
                quantity: cartItem.quantity,
                price: product.price,
            });
            orderItems.push(orderItem);
            await this.productService.decreaseStock(product.id, cartItem.quantity);
        }
        const order = this.orderRepository.create({
            customerEmail: checkoutDto.customerEmail,
            customerName: checkoutDto.customerName,
            totalPrice,
            status: 'completed',
            items: orderItems,
        });
        const savedOrder = await this.orderRepository.save(order);
        await this.cartService.clearCart(checkoutDto.sessionId);
        return savedOrder;
    }
    async getOrders() {
        return this.orderRepository.find({
            relations: ['items', 'items.product'],
            order: { createdAt: 'DESC' },
        });
    }
    async getOrder(id) {
        return this.orderRepository.findOne({
            where: { id },
            relations: ['items', 'items.product'],
        });
    }
    async getOrderByEmail(email) {
        return this.orderRepository.find({
            where: { customerEmail: email },
            relations: ['items', 'items.product'],
        });
    }
    async updateOrderStatus(id, status) {
        await this.orderRepository.update(id, { status });
        return this.getOrder(id);
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        cart_service_1.CartService,
        product_service_1.ProductService])
], OrderService);
//# sourceMappingURL=order.service.js.map