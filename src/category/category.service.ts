import { Injectable, NotFoundException } from '@nestjs/common'
import { FileService } from 'src/file/file.service'
import { PrismaService } from 'src/prisma.service'
import { CategoryDto } from './dto/category.dto'

@Injectable()
export class CategoryService {
	constructor(
		private prisma: PrismaService,
		private fileService: FileService
	) {}

	async getAll() {
		return await this.prisma.category.findMany({
			include: {
				_count: {
					select: {
						products: true
					}
				}
			},
			orderBy: {
				products: {
					_count: 'desc'
				}
			}
		})
	}

	async getById(id: string) {
		const category = await this.prisma.category.findUnique({
			where: { id }
		})

		if (!category) throw new NotFoundException('Категория не найдена')

		return category
	}

	async create(dto: CategoryDto) {
		return this.prisma.category.create({
			data: {
				name: dto.name,
				image: dto.image
			}
		})
	}

	async update(id: string, dto: CategoryDto) {
		await this.getById(id)

		return this.prisma.category.update({
			where: { id },
			data: {
				name: dto.name,
				image: dto.image
			}
		})
	}

	async delete(id: string) {
		const category = await this.getById(id)

		if (category.image && category.image.length) {
			await this.fileService.deleteFiles({ paths: [category.image] })
		}

		return this.prisma.category.delete({
			where: { id }
		})
	}
}
