import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): { status: 'ok'; service: 'smart-cupom-api' } {
    return { status: 'ok', service: 'smart-cupom-api' };
  }
}
