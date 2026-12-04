import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

/**
 * A regular item whose quality decreases by the same amount every day,
 * and by that amount again once past its sell-by date.
 */
export class DegradingItemUpdater extends BaseItemUpdater {
  private dailyRate: number;

  constructor(dailyRate: number) {
    super();
    this.dailyRate = dailyRate;
  }

  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.decreaseQuality(item, this.dailyRate);
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.decreaseQuality(item, this.dailyRate);
  }
}
