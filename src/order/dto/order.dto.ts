import { OrderStatus } from '@prisma/client'
import { Type } from 'class-transformer'
import {
	IsArray,
	IsEnum,
	IsNumber,
	IsOptional,
	IsString,
	ValidateNested
} from 'class-validator'

export class OrderDto {
	@IsOptional()
	@IsEnum(OrderStatus, {
		message:
			'Статус заказа должен быть одним из: ' +
			Object.values(OrderStatus).join(', ')
	})
	status: OrderStatus

	@IsArray({
		message: 'В заказе нет ни одного товара'
	})
	@ValidateNested({ each: true })
	@Type(() => OrderItemDto)
	items: OrderItemDto[]
}

export class OrderItemDto {
	@IsNumber(
		{},
		{
			message: 'Количество товара должно быть числом'
		}
	)
	quantity: number

	@IsNumber({}, { message: 'Цена товара должна быть числом' })
	price: number

	@IsString({ message: 'ID товара должен быть строкой' })
	productId: string
}
