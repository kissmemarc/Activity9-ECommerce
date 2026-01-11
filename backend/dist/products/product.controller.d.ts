import { ProductService } from './product.service';
import { CreateProductDto } from '../dto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(createProductDto: CreateProductDto): Promise<import("./product.entity").Product>;
    findAll(category?: string): Promise<import("./product.entity").Product[]>;
    findOne(id: string): Promise<import("./product.entity").Product>;
    update(id: string, updateData: Partial<CreateProductDto>): Promise<import("./product.entity").Product>;
    remove(id: string): Promise<void>;
}
