import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // CREATE
  async create(userDto: UserDto): Promise<User> {
    const user = this.userRepository.create(userDto);
    return this.userRepository.save(user);
  }

  // READ ALL
  findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  // READ ONE
  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`Utilisateur #${id} non trouvé`);
    return user;
  }

  // UPDATE avec preload et champs obligatoires
  async update(id: number, userDto: UserDto): Promise<User> {
    // Vérification manuelle des champs obligatoires
    if (!userDto.name || !userDto.photo) {
      throw new BadRequestException('Le nom et la photo sont obligatoires');
    }

    const userToUpdate = await this.userRepository.preload({
      id: id,
      ...userDto,
    });

    if (!userToUpdate) {
      throw new NotFoundException(`Utilisateur #${id} non trouvé`);
    }

    return this.userRepository.save(userToUpdate);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Utilisateur #${id} non trouvé`);
    }
  }
}
