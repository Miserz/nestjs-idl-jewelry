import { IsString } from "class-validator"

export class MaterialDto {
	@IsString({
		message: 'Название материала обязательно'
	})
	name: string
}