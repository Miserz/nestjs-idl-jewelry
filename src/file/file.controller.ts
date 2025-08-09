import {
	Body,
	Controller,
	Delete,
	HttpCode,
	Post,
	Query,
	UploadedFiles,
	UseInterceptors
} from '@nestjs/common'
import { FilesInterceptor } from '@nestjs/platform-express'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { FileService } from './file.service'
import { dot } from "node:test/reporters"
import { FileDto } from "./dto/file.dto"

@Controller('files')
export class FileController {
	constructor(private readonly fileService: FileService) {}

	@HttpCode(200)
	@UseInterceptors(FilesInterceptor('files'))
	@Auth('ADMIN')
	@Post()
	async saveFiles(
		@UploadedFiles() files: Express.Multer.File[],
		@Query('folder') folder?: string
	) {
		return this.fileService.saveFiles(files, folder)
	}

	@HttpCode(200)
	@Auth('ADMIN')
	@Delete()
	async deleteFiles(@Body() dto: FileDto) {
		return this.fileService.deleteFiles(dto)
	}
}
