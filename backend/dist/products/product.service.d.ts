import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from '../dto';
export declare class ProductService {
    private productRepository;
    constructor(productRepository: Repository<Product>);
    create(createProductDto: CreateProductDto): Promise<Product>;
    findAll(): Promise<Product[]>;
    findOne(id: string): Promise<Product>;
    update(id: string, updateData: Partial<CreateProductDto>): Promise<Product>;
    remove(id: string): Promise<void>;
    decreaseStock(productId: string, quantity: number): Promise<void>;
    findByCategory(category: string): Promise<Product[]>;
}
