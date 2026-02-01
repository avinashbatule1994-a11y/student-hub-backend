import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    private users: any[] = [];//temporary(no DB);
    register(data: any) {
        this.users.push(data);
        return {
            message: 'user registered successfully',
            user: data
        }
    }
    login(email: string, password: string) {
        const user = this.users.find(u => u.email === email && u.password === password
        );
        if (!user) {
            return { message: "invalid credential" };
        }
        return {
            message: 'login successfully',
            token: 'fake-jwt-token',
            role: user.role
        };
    }
}
