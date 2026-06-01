import { Module } from '@nestjs/common';
import { BillingFacade } from './facade/billing.facade';
import { BILLING_FACADE } from './facade/billing.tokens';

@Module({
  providers: [
    BillingFacade,
    {
      provide: BILLING_FACADE,
      useExisting: BillingFacade,
    },
  ],
  exports: [BillingFacade, BILLING_FACADE],
})
export class BillingModule {}
