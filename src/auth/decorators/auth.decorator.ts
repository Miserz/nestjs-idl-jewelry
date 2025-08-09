import { UseGuards } from '@nestjs/common'
import { AdminRoleGuard } from '../guards/admin-role.guard'
import { JwtAuthGuard } from '../guards/jwt-auth.guard'

export const Auth = (role: 'ADMIN' | 'USER' = 'USER') =>
	role === 'ADMIN'
		? UseGuards(JwtAuthGuard, AdminRoleGuard)
		: UseGuards(JwtAuthGuard)
