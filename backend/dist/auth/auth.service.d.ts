import { JwtService } from '@nestjs/jwt';
import { UserService } from '../users/user.service';
import { SignupDto, LoginDto } from './dto/auth.dto';
import { UserRole } from '../users/user.entity';
export declare class AuthService {
    private userService;
    private jwtService;
    constructor(userService: UserService, jwtService: JwtService);
    signup(signupDto: SignupDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: UserRole;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: UserRole;
        };
    }>;
    validateUser(email: string, password: string): Promise<any>;
}
