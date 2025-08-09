import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { MaterialDto } from './dto/material.dto'

@Injectable()
export class MaterialService {
	constructor(private prisma: PrismaService) {}

	async getAll() {
		return await this.prisma.material.findMany({
			orderBy: {
				createdAt: 'desc'
			}
		})
	}

	async getById(id: string) {
		const material = await this.prisma.material.findUnique({
			where: { id }
		})

		if (!material) throw new NotFoundException('Материал не найден')

		return material
	}

	async create(dto: MaterialDto) {
		return this.prisma.material.create({
			data: {
				name: dto.name
			}
		})
	}

	async update(id: string, dto: MaterialDto) {
		await this.getById(id)

		return this.prisma.material.update({
			where: { id },
			data: {
				name: dto.name
			}
		})
	}

	async delete(id: string) {
		await this.getById(id)

		return this.prisma.material.delete({
			where: { id }
		})
	}
}
