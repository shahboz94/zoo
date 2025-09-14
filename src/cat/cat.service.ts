import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'MYEOWWW!';
  }
  public introduce(): string {
    return 'My name is Tom!';
  }
}
