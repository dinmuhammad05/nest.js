import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ required: true, description: 'user nomini saqlaydi' })
  name: string;

  @ApiProperty({
    description:
      'user yoshini qabul qiladi qaysi qatlam bizni sitemizdan foydalanishini aniqlash uchun',
  })
  age: number;

  @ApiProperty({ description: "user emailini qabul qiladi bog'lanish uchun" })
  email: string;
}
