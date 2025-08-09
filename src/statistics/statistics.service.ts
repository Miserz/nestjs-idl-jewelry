import { Injectable } from '@nestjs/common'

import * as dayjs from 'dayjs'
import 'dayjs/locale/ru'
import { PrismaService } from 'src/prisma.service'

dayjs.locale('ru')

const mouthNames = [
	'янв',
	'фев',
	'мар',
	'апр',
	'май',
	'июн',
	'июл',
	'авг',
	'сен',
	'окт',
	'ноя',
	'дек'
]

@Injectable()
export class StatisticsService {
	constructor(private prisma: PrismaService) {}

	async getMainStatistics() {
		const totalRevenue = await this.calculateTotalRevenue()
		const totalOrders = await this.totalOrders()
		const productsCount = await this.countProducts()
		const customersCount = await this.countCustomers()

		return [
			{ id: 1, name: 'Общая прибыль', value: totalRevenue },
			{ id: 2, name: 'Количество заказов', value: totalOrders },
			{ id: 3, name: 'Количество товаров', value: productsCount },
			{ id: 4, name: 'Количество клиентов', value: customersCount }
		]
	}

	async getMiddleStatistics() {
		const monthlySales = await this.calculateMonthlySales()

		return { monthlySales }
	}

	private async calculateTotalRevenue() {
		const orders = await this.prisma.order.findMany({
			include: {
				items: true
			}
		})

		const totalRevenue = orders.reduce((acc, order) => {
			const total = order.items.reduce((itemAcc, item) => {
				return itemAcc + item.price * item.quantity
			}, 0)
			return acc + total
		}, 0)

		return totalRevenue
	}

	private async totalOrders() {
		const totalOrders = await this.prisma.order.count()

		return totalOrders
	}

	private async countProducts() {
		const productCount = await this.prisma.product.count()

		return productCount
	}

	private async countCustomers() {
		const customerCount = await this.prisma.user.count()

		return customerCount
	}

	private async calculateMonthlySales() {
		const startDate = dayjs().subtract(30, 'days').startOf('day').toDate()
		const endDate = dayjs().endOf('day').toDate()

		const salesRaw = await this.prisma.order.findMany({
			where: {
				createdAt: {
					gte: startDate,
					lte: endDate
				}
			},
			include: {
				items: true
			}
		})

		const formatDate = (date: Date): string => {
			return `${date.getDate()} ${mouthNames[date.getMonth()]}`
		}

		const salesByDate = new Map<string, number>()

		salesRaw.forEach(order => {
			const formattedDate = formatDate(new Date(order.createdAt))

			const total = order.items.reduce((total, item) => {
				return total + item.price * item.quantity
			}, 0)

			if (salesByDate.has(formattedDate)) {
				salesByDate.set(formattedDate, salesByDate.get(formattedDate)! + total)
			} else {
				salesByDate.set(formattedDate, total)
			}
		})

		const monthlySales = Array.from(salesByDate, ([date, value]) => ({
			date,
			value
		}))

		return monthlySales
	}
}
