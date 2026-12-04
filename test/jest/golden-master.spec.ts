import * as fs from 'fs';
import * as path from 'path';
import { Item, GildedRose } from '@/gilded-rose';

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const DAYS = 3;
const REFERENCE = path.join(__dirname, '..', 'fixtures', 'golden-master.txt');

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);
  let line = `${item.name}, ${item.sellIn}, ${item.quality}`;

  for (let day = 1; day <= DAYS; day++) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }

  return line + '\n';
}

function simulate(): string {
  let output = '';

  for (const name of NAMES) {
    for (let sellIn = -2; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        output += simulateOne(name, sellIn, quality);
      }
    }
  }

  for (let sellIn = -2; sellIn <= 15; sellIn++) {
    output += simulateOne('Sulfuras, Hand of Ragnaros', sellIn, 80);
  }

  return output;
}

describe('golden master', () => {
  it('matches the reference generated from the original implementation', () => {
    const actual = simulate();

    if (process.env.UPDATE_GOLDEN_MASTER === '1') {
      fs.mkdirSync(path.dirname(REFERENCE), { recursive: true });
      fs.writeFileSync(REFERENCE, actual);
    }

    expect(actual).toBe(fs.readFileSync(REFERENCE, 'utf8'));
  });
});
