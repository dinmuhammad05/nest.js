import { Injectable } from '@nestjs/common';
import { IUser } from './entity/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  private users: IUser[] = [];

  async createUser(createUserDto: CreateUserDto) {
    this.users.push(createUserDto);
    return this.users.at(-1);
  }

  async getAll() {
    return this.users;
  }

  async getById(id: string) {
    const idN = Number(id) - 1;

    if (0 > idN || idN > this.users.length) return 'not found';
    return this.users[idN];
  }

  async update(id: string, data: any) {
    const idN = Number(id) - 1;

    if (0 > idN || idN > this.users.length) return 'not found';
    return (this.users[idN] = data);
  }

  async delete(id: string) {
    const idN = Number(id) - 1;

    if (0 > idN || idN > this.users.length) return 'not found';
    return this.users.splice(idN, 1)[0];
  }
}
