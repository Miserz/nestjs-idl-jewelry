import { Module } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { CategoryController } from './category.controller'
import { CategoryService } from './category.service'
import { FileModule } from "src/file/file.module"

@Module({
	imports: [FileModule],
	controllers: [CategoryController],
	providers: [CategoryService, PrismaService]
})
export class CategoryModule {}
