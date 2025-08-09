import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Post,
	Put,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { MaterialDto } from './dto/material.dto'
import { MaterialService } from './material.service'

@Controller('materials')
export class MaterialController {
	constructor(private readonly materialService: MaterialService) {}

	@Get()
	async getAll() {
		return this.materialService.getAll()
	}

	@Get('by-id/:id')
	async getById(@Param('id') id: string) {
		return this.materialService.getById(id)
	}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Auth('ADMIN')
	@Post('')
	async create(@Body() dto: MaterialDto) {
		return this.materialService.create(dto)
	}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Auth('ADMIN')
	@Put(':id')
	async update(@Param('id') id: string, @Body() dto: MaterialDto) {
		return this.materialService.update(id, dto)
	}

	@HttpCode(200)
	@Auth('ADMIN')
	@Delete(':id')
	async delete(@Param('id') id: string) {
		return this.materialService.delete(id)
	}
}
