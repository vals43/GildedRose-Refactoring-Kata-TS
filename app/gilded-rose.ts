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
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

  private static readonly MIN_QUALITY = 0;
  private static readonly MAX_QUALITY = 50;
  private static readonly BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
  private static readonly BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (!GildedRose.isAgedBrie(item) && !GildedRose.isBackstagePasses(item)) {
        if (!GildedRose.isSulfuras(item)) {
          GildedRose.decreaseQuality(item);
        }
      } else {
        GildedRose.increaseQuality(item);

        if (GildedRose.isBackstagePasses(item)) {
          if (item.sellIn < GildedRose.BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            GildedRose.increaseQuality(item);
          }

          if (item.sellIn < GildedRose.BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            GildedRose.increaseQuality(item);
          }
        }
      }

      if (!GildedRose.isSulfuras(item)) {
        item.sellIn = item.sellIn - 1;
      }

      if (GildedRose.isExpired(item)) {
        if (!GildedRose.isAgedBrie(item)) {
          if (!GildedRose.isBackstagePasses(item)) {
            if (!GildedRose.isSulfuras(item)) {
              GildedRose.decreaseQuality(item);
            }
          } else {
            item.quality = GildedRose.MIN_QUALITY;
          }
        } else {
          GildedRose.increaseQuality(item);
        }
      }
    }

    return this.items;
  }

  private static isAgedBrie(item: Item): boolean {
    return item.name === GildedRose.AGED_BRIE;
  }

  private static isSulfuras(item: Item): boolean {
    return item.name === GildedRose.SULFURAS;
  }

  private static isBackstagePasses(item: Item): boolean {
    return item.name === GildedRose.BACKSTAGE_PASSES;
  }

  private static isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  private static increaseQuality(item: Item): void {
    if (item.quality < GildedRose.MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private static decreaseQuality(item: Item): void {
    if (item.quality > GildedRose.MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
