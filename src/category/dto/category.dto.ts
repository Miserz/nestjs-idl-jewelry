import { IsNotEmpty, IsString } from 'class-validator'

export class CategoryDto {
	@IsString({
		message: 'Название категории обязательно'
	})
	name: string

	@IsString({
		message: 'Укажите одну картинку',
		each: true
	})
	@IsNotEmpty({
		message: 'Путь к картинке не может быть пустыми',
		each: true
	})
	image: string
}
