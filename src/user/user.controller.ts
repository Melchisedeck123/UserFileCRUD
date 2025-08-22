import { Controller, Get, Post, Body, Param, Patch, Delete, UploadedFile, UseInterceptors, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @UseInterceptors(FileInterceptor('photo', {
    storage: diskStorage({
      destination: './public/images', // dossier où les photos seront stockées
      filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = extname(file.originalname);
        callback(null, `user-${uniqueSuffix}${ext}`);
      },
    }),
  }))
  async create(@Body() body: UserDto, @UploadedFile() file: Express.Multer.File) {
    if (file) body.photo = file.filename;
    return this.userService.create(body);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('photo', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = extname(file.originalname);
        callback(null, `user-${uniqueSuffix}${ext}`);
      },
    }),
  }))
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: UserDto, @UploadedFile() file: Express.Multer.File) {
    if (file) body.photo = file.filename;
    return this.userService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.userService.remove(id);
  }
}
