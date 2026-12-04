# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the unit tests from the Command-Line

There are three unit test frameworks to choose from, Jest, Mocha and Vitest.

```sh
npm run test:jest
```

To run all tests in watch mode

```sh
npm run test:jest:watch
```

Mocha

```sh
npm run test:mocha
```

Vitest

```sh
npm run test:vitest
```

To run Vitest in watch mode

```sh
npm run test:vitest:watch
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the Python executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python

## Refactoring notes

The behavior is protected by characterization tests and a 3690-scenario golden master. `Item` is untouched.

`GildedRose` delegates each item to an `ItemUpdater` chosen by `ItemUpdaterFactory`:

- `BaseItemUpdater` holds the daily-update template: change the quality, decrement `sellIn`, then apply the expired-item adjustment. It also owns the 0..50 quality bounds.
- `DegradingItemUpdater` handles regular items. Its daily rate is 1 for normal items and 2 for items whose name starts with `Conjured`.
- `AgedBrieUpdater` increases quality, `BackstagePassUpdater` applies the 11/6 thresholds and resets quality after the concert, and `SulfurasUpdater` is a no-op.
- Invalid input (null inventory, null item, null name) fails fast with a `TypeError`.

This keeps each update rule in one class and the day/expiry ordering in a single place.

