import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'admin',
      database: 'erp_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // disable this in production
    }),
    ProductsModule,
  ],
})
export class AppModule {}