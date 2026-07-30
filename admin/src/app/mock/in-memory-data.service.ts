import { Injectable } from '@angular/core';
import { InMemoryDbService, ParsedRequestUrl, RequestInfoUtilities } from 'angular-in-memory-web-api';
import { CODE_LISTS, DELIVERY_SLOTS, ORDERS, PLANS, PRODUCTS, USERS } from './seed-data';

/**
 * In-memory backend for the deployed demo: intercepts HttpClient calls so the
 * app works statically on GitHub Pages with zero backend. The same URLs are
 * served by the NestJS reference API (api/) for a local full-stack run.
 */
@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    return {
      plans: structuredClone(PLANS),
      products: structuredClone(PRODUCTS),
      deliverySlots: structuredClone(DELIVERY_SLOTS),
      users: structuredClone(USERS),
      orders: structuredClone(ORDERS),
      codeLists: structuredClone(CODE_LISTS),
    };
  }

  /** Map the real API's kebab-case routes onto the in-memory collections. */
  parseRequestUrl(url: string, utils: RequestInfoUtilities): ParsedRequestUrl {
    const mapped = url
      .replace('/delivery-slots', '/deliverySlots')
      .replace('/code-lists', '/codeLists');
    return utils.parseRequestUrl(mapped);
  }

  genId<T extends { id: number }>(collection: T[]): number {
    return collection.length ? Math.max(...collection.map((item) => item.id)) + 1 : 1;
  }
}
