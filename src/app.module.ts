import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import * as dotenv from 'dotenv';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { join } from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';
dotenv.config()

@Module({
  imports: [
    TypeOrmModule.forRoot({
    type: process.env.DB_TYPE as 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: ['dist/**/*.entity{.ts,.js}'],
    synchronize: true,
}),
    UserModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public/images'), // dossier physique sur le disque
      serveRoot: '/images', // URL pour y accéder
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
