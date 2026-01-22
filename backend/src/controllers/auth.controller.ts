import { Request, Response } from 'express';
import { authService } from '../services/auth.service';

export class AuthController {
    async register(req: Request, res: Response) {
        try {
            const { email, password, name } = req.body;
            const result = await authService.register({ email, password, name });

            // Set refresh token as HTTP-only cookie
            res.cookie('refreshToken', result.tokens.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });

            res.status(201).json({
                message: 'User registered successfully',
                user: result.user,
                accessToken: result.tokens.accessToken,
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Registration failed';
            res.status(400).json({ error: message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await authService.login({ email, password });

            // Set refresh token as HTTP-only cookie
            res.cookie('refreshToken', result.tokens.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });

            res.status(200).json({
                message: 'Login successful',
                user: result.user,
                accessToken: result.tokens.accessToken,
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Login failed';
            res.status(401).json({ error: message });
        }
    }

    async refresh(req: Request, res: Response) {
        try {
            const refreshToken = req.cookies.refreshToken || req.body.refreshToken;

            if (!refreshToken) {
                return res.status(401).json({ error: 'Refresh token is required' });
            }

            const tokens = await authService.refresh(refreshToken);

            // Update refresh token cookie
            res.cookie('refreshToken', tokens.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });

            res.status(200).json({
                message: 'Token refreshed successfully',
                accessToken: tokens.accessToken,
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Token refresh failed';
            res.status(401).json({ error: message });
        }
    }

    async logout(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;

            if (userId) {
                await authService.logout(userId);
            }

            // Clear refresh token cookie
            res.clearCookie('refreshToken');

            res.status(200).json({ message: 'Logged out successfully' });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Logout failed';
            res.status(500).json({ error: message });
        }
    }

    async me(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const user = await authService.getUserById(userId);

            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }

            res.status(200).json({ user });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to get user';
            res.status(500).json({ error: message });
        }
    }
}

export const authController = new AuthController();
