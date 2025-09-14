import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW-WOWWW!';
  }
  public introduce(): string {
    return 'My name is Rex!';
  }
  public modifyDetail(): string {
    return 'Successfully modified';
  }
}
