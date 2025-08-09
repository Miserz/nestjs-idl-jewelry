import { Module } from '@nestjs/common'
import { FileModule } from 'src/file/file.module'
import { PrismaService } from 'src/prisma.service'
import { ProductController } from './product.controller'
import { ProductService } from './product.service'

@Module({
	imports: [FileModule],
	controllers: [ProductController],
	providers: [ProductService, PrismaService]
})
export class ProductModule {}
