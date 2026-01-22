import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { CreateUserInput, LoginInput, TokenPair, UserPayload } from '../types';
import { generateTokenPair, verifyRefreshToken } from '../utils/jwt.utils';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

export class AuthService {
    async register(input: CreateUserInput): Promise<{ user: { id: string; email: string; name: string }; tokens: TokenPair }> {
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: input.email },
        });

        if (existingUser) {
            throw new Error('User with this email already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);

        // Create user
        const user = await prisma.user.create({
            data: {
                email: input.email,
                password: hashedPassword,
                name: input.name,
            },
        });

        // Generate tokens
        const payload: UserPayload = { userId: user.id, email: user.email };
        const tokens = generateTokenPair(payload);

        // Store refresh token
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: tokens.refreshToken },
        });

        return {
            user: { id: user.id, email: user.email, name: user.name },
            tokens,
        };
    }

    async login(input: LoginInput): Promise<{ user: { id: string; email: string; name: string }; tokens: TokenPair }> {
        // Find user
        const user = await prisma.user.findUnique({
            where: { email: input.email },
        });

        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(input.password, user.password);

        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }

        // Generate tokens
        const payload: UserPayload = { userId: user.id, email: user.email };
        const tokens = generateTokenPair(payload);

        // Store refresh token
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: tokens.refreshToken },
        });

        return {
            user: { id: user.id, email: user.email, name: user.name },
            tokens,
        };
    }

    async refresh(refreshToken: string): Promise<TokenPair> {
        try {
            // Verify refresh token
            const payload = verifyRefreshToken(refreshToken);

            // Find user and check if refresh token matches
            const user = await prisma.user.findUnique({
                where: { id: payload.userId },
            });

            if (!user || user.refreshToken !== refreshToken) {
                throw new Error('Invalid refresh token');
            }

            // Generate new tokens
            const newPayload: UserPayload = { userId: user.id, email: user.email };
            const tokens = generateTokenPair(newPayload);

            // Update refresh token
            await prisma.user.update({
                where: { id: user.id },
                data: { refreshToken: tokens.refreshToken },
            });

            return tokens;
        } catch (error) {
            throw new Error('Invalid refresh token');
        }
    }

    async logout(userId: string): Promise<void> {
        await prisma.user.update({
            where: { id: userId },
            data: { refreshToken: null },
        });
    }

    async getUserById(userId: string) {
        return prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, email: true, name: true, createdAt: true },
        });
    }
}

export const authService = new AuthService();
