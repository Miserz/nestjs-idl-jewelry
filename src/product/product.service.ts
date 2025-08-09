import { Injectable, NotFoundException } from '@nestjs/common'
import { Product } from '@prisma/client'
import { FileService } from 'src/file/file.service'
import { PrismaService } from 'src/prisma.service'
import { ProductDto } from './dto/product.dto'

@Injectable()
export class ProductService {
	constructor(
		private prisma: PrismaService,
		private fileService: FileService
	) {}

	private _addBadgeToProduct(
		product: Product & { orderItems?: { id: string }[] }
	) {
		let badge: 'NEW' | 'HOT' | null = null
		const sevenDaysAgo = new Date()
		sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

		const salesCount = product.orderItems?.length || 0
		if (salesCount > 10) {
			badge = 'HOT'
		} else if (product.createdAt >= sevenDaysAgo) {
			badge = 'NEW'
		}

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const { orderItems, ...rest } = product
		return { ...rest, badge }
	}

	async getAll(searchTerm?: string) {
		const products = await this.prisma.product.findMany({
			where: searchTerm
				? {
						OR: [
							{
								name: {
									contains: searchTerm,
									mode: 'insensitive'
								}
							}
						]
					}
				: {},
			orderBy: {
				createdAt: 'desc'
			},
			include: {
				category: true,
				materials: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		return products.map(this._addBadgeToProduct)
	}

	private async getSearchTermFilter(searchTerm: string) {
		const products = await this.prisma.product.findMany({
			where: {
				OR: [
					{
						name: {
							contains: searchTerm,
							mode: 'insensitive'
						}
					}
				]
			},
			include: {
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})
		return products.map(this._addBadgeToProduct)
	}

	async getById(id: string) {
		const product = await this.prisma.product.findUnique({
			where: {
				id
			},
			include: {
				category: true,
				materials: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		if (!product) throw new NotFoundException('Товар не найден')

		return this._addBadgeToProduct(product)
	}

	async getByCategory(categoryId: string) {
		const products = await this.prisma.product.findMany({
			where: {
				categoryId: categoryId
			},
			include: {
				category: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		if (!products) throw new NotFoundException('Товары не найдены')

		return products.map(this._addBadgeToProduct)
	}

	async getMostPopular() {
		const mostPopularProducts = await this.prisma.orderItem.groupBy({
			by: ['productId'],
			_count: {
				id: true
			},
			orderBy: {
				_count: {
					id: 'desc'
				}
			}
		})

		const productIds = mostPopularProducts
			.map(item => item.productId)
			.filter((id): id is string => id !== null)

		const products = await this.prisma.product.findMany({
			where: {
				id: {
					in: productIds
				}
			},
			include: {
				category: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		return products.map(this._addBadgeToProduct)
	}

	async getNewArrivals() {
		const sevenDaysAgo = new Date()
		sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

		const products = await this.prisma.product.findMany({
			where: {
				createdAt: {
					gte: sevenDaysAgo
				}
			},
			orderBy: {
				createdAt: 'desc'
			},
			include: {
				category: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		return products.map(this._addBadgeToProduct)
	}

	async getSimilar(id: string) {
		const currentProduct = await this.getById(id)

		if (!currentProduct) throw new NotFoundException('Текущий товар не найден')

		const products = await this.prisma.product.findMany({
			where: {
				categoryId: currentProduct.categoryId,
				NOT: {
					id: currentProduct.id
				}
			},
			orderBy: {
				createdAt: 'desc'
			},
			include: {
				category: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})

		return products.map(this._addBadgeToProduct)
	}

	async create(dto: ProductDto) {
		const product = await this.prisma.product.create({
			data: {
				name: dto.name,
				description: dto.description,
				price: dto.price,
				discount: dto.discount || 0,
				stock: dto.stock || 0,
				images: dto.images,
				categoryId: dto.categoryId,
				materials: {
					connect: dto.materials.map(materialId => ({ id: materialId }))
				}
			},
			include: {
				materials: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})
		return this._addBadgeToProduct(product)
	}

	async update(id: string, dto: ProductDto) {
		await this.getById(id)

		const { materials, ...rest } = dto

		const product = await this.prisma.product.update({
			where: {
				id
			},
			data: {
				...rest,
				materials: {
					connect: materials.map(materialId => ({ id: materialId }))
				}
			},
			include: {
				materials: true,
				orderItems: {
					select: {
						id: true
					}
				}
			}
		})
		return this._addBadgeToProduct(product)
	}

	async delete(id: string) {
		const product = await this.getById(id)

		if (product.images && product.images.length) {
			await this.fileService.deleteFiles({ paths: product.images })
		}

		return this.prisma.product.delete({
			where: { id }
		})
	}
}
