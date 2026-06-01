import { Injectable } from '@nestjs/common';
import { BillingPublicInterface } from './billing-public.interface';

@Injectable()
export class BillingFacade implements BillingPublicInterface {
  isEnabled() {
    return false;
  }
}
