import {
	ArrayMinSize,
	IsIn,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString
} from 'class-validator'

export class ProductDto {
	@IsString({
		message: 'Название обязательно'
	})
	@IsNotEmpty({
		message: 'Название не может быть пустым'
	})
	name: string

	@IsString({
		message: 'Описание обязательно'
	})
	@IsNotEmpty({
		message: 'Описание не может быть пустым'
	})
	description: string

	@IsNumber(
		{},
		{
			message: 'Цена обязательна'
		}
	)
	@IsNotEmpty({
		message: 'Цена не может быть пустой'
	})
	price: number

	discount?: number

	@IsString({
		message: 'Укажите хотя бы одну картинку',
		each: true
	})
	@ArrayMinSize(1, {
		message: 'Должна быть хотя бы одна картинка'
	})
	@IsNotEmpty({
		message: 'Путь к картинке не может быть пустыми',
		each: true
	})
	images: string[]

	@IsNumber(
		{},
		{
			message: 'Наличие обязательно'
		}
	)
	@IsNotEmpty({
		message: 'Наличие не может быть пустым'
	})
	stock?: number

	@IsString({
		message: 'Категория товара'
	})
	@IsNotEmpty({
		message: 'ID категории не может быть пустым'
	})
	categoryId: string

	@IsString({
		message: 'Укажите хотя бы один материал',
		each: true
	})
	@ArrayMinSize(1, {
		message: 'Должен быть хотя бы один материал'
	})
	@IsNotEmpty({
		message: 'ID материала не может быть пустым',
		each: true
	})
	materials: string[]

	@IsOptional()
	@IsString()
	@IsIn(['NEW', 'HOT'])
	badge?: 'NEW' | 'HOT'
}
