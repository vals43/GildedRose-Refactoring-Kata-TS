import { ItemUpdaterFactory } from './item-updater-factory';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  private updaterFactory = new ItemUpdaterFactory();

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    if (this.items === null || this.items === undefined) {
      throw new TypeError('items must not be null or undefined');
    }

    for (const item of this.items) {
      if (item === null || item === undefined) {
        throw new TypeError('item must not be null or undefined');
      }

      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
