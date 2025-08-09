import { ArrayMinSize, IsNotEmpty, IsString } from 'class-validator'

export class FileDto {
	@IsString({
		message: 'Укажите хотя бы один файл',
		each: true
	})
	@ArrayMinSize(1, {
		message: 'Должна быть хотя бы один файл'
	})
	@IsNotEmpty({
		message: 'Путь к файлу не может быть пустыми',
		each: true
	})
	paths: string[]
}
