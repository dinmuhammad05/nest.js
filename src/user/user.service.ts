import { Injectable, NotFoundException } from '@nestjs/common';
import { IUser } from './entity/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { v4 } from 'uuid';
import { ApiBody } from '@nestjs/swagger';

@Injectable()
export class UserService {
  private users: IUser[] = [];

  async createUser(createUserDto: CreateUserDto) {
    this.users.push({ id: v4(), ...createUserDto });
    return this.users.at(-1);
  }

  async getAll() {
    return this.users;
  }

  async getById(id: string) {
    const user = this.users.find((user: IUser) => user.id === id);
    if (!user) throw new NotFoundException();

    return user;
  }


  async update(id: string, data: any) {
    const index = this.users.findIndex((user: IUser) => user.id === id);
    if (index === -1) throw new NotFoundException();
    return (this.users[index] = { ...this.users[index], ...data });
  }

  async delete(id: string) {
    const index = this.users.findIndex((user: IUser) => user.id === id);
    if (index === -1) throw new NotFoundException();
    return this.users.splice(index, 1)[0];
  }
}
