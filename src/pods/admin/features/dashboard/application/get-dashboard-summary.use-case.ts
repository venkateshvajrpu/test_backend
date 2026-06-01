import { Injectable } from '@nestjs/common';

@Injectable()
export class GetDashboardSummaryUseCase {
  execute(tenantSlug: string) {
    return {
      tenantSlug,
      metrics: {
        vendors: 0,
        menuItems: 0,
        ordersToday: 0,
        tableBookingsToday: 0,
        cateringRequests: 0,
        activeOffers: 0,
      },
      modules: [
        'Vendors',
        'Menu',
        'Orders',
        'Table Booking',
        'Catering',
        'Bills/Invoices',
        'Offers/Coupons',
      ],
    };
  }
}
