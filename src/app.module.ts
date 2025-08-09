import { Module } from '@nestjs/common'

import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { MaterialModule } from './material/material.module';
import { CategoryModule } from './category/category.module';
import { OrderModule } from './order/order.module';
import { StatisticsModule } from './statistics/statistics.module';
import { ProductModule } from './product/product.module';
import { FileModule } from './file/file.module';

@Module({
	imports: [ConfigModule.forRoot(), AuthModule, UserModule, MaterialModule, CategoryModule, OrderModule, StatisticsModule, ProductModule, FileModule]
})
export class AppModule {}
