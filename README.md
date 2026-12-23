# Lunonis methods: open data

Three tables about birth charts, free to use under CC BY 4.0. Each belongs to a method with a free calculator.

| File | Method | Rows |
| --- | --- | --- |
| `data/last-seen-sky.csv` | [Last Seen Sky](https://lunonis.com/last-seen-sky) | 6,107 date ranges, every birth date from 1900 to 2030 |
| `data/minute-margin.csv` | [Minute Margin](https://lunonis.com/minute-margin) | 12 cities, 1,000 random births each |
| `data/quiet-days-2027.csv` | [Quiet Days](https://lunonis.com/quiet-days) | 365 days of 2027, 10,000 random births |

These are calculated positions and random births. There is no personal data.

## Last Seen Sky

When did the Sun, Mercury, Venus, Mars, Jupiter and Saturn last stand in the same six zodiac signs as on a birth date? Signs are tropical, at noon UTC. The search goes back to 1 January 3000 BC.

- 39% of birth dates have no earlier match in that time.
- 69% have none since before AD 1.
- The quickest return took about 60 years.

Columns: `birth_from`, `birth_to`, the six signs, `last_seen_from`, `last_seen_to`. Empty `last_seen` fields mean no match. The match must have ended at least a year before the birth. Dates before 15 October 1582 are in the Julian calendar, and BC years are numbered astronomically: `0000` is 1 BC, `-0186` is 187 BC.

A second run with Swiss Ephemeris gave the same answer for 99% of the dates.

Look up a date (Node 18 or later, no dependencies):

```sh
node last-seen.mjs 2000-01-01
# capricorn, capricorn, sagittarius, aquarius, aries, taurus
# last seen: 1382-12-15 to 1382-12-29
```

## Minute Margin

How many minutes can a birth time be off before something in the chart changes? We moved each birth minute by minute, both ways, and watched the Rising sign, the Midheaven sign, the Moon sign and the Placidus house of the Sun, the Moon and the eight planets, Pluto included.

- In half of the charts something changes within 4 minutes.
- Within 15 minutes, that is true of 97%.

Columns: city, latitude, births, the median margin, and the share of charts in which anything, or the Rising sign alone, changes within 5, 15 or 30 minutes.

## Quiet Days

On how many days of 2027 does no planet make a close aspect to a birth chart? Aspects are 0, 60, 90, 120 and 180 degrees within 1 degree, from the Sun and the planets in the sky at 12:00 UTC to the natal Sun, Moon and planets.

- Half of the charts have 5 quiet days or fewer. 23% have none.
- The quietest date, 13 June, is quiet for 6% of charts.

Columns: `date`, `quiet_for_pct_of_births`.

## What this is not

The tables describe the sky and the geometry of charts. They do not test whether astrology works.

## Credit

Data: CC BY 4.0 (see `LICENSE`). Please credit the method by name with a link, for example "Last Seen Sky by Lunonis, https://lunonis.com/last-seen-sky". The code in `last-seen.mjs` is free to use without credit (CC0).

All methods: https://lunonis.com/methods

Methods for two people, by our sister site Synastia: https://github.com/lunonis/synastia-methods
