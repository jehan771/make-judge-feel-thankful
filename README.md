# Make the AI Judge Feel Thankful

[![competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jehan771/make-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jehan771/make-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

## What it does

`main.ts` writes one short thank-you note to `/output/entry.txt`. The note is
about a smooth stone passed from one pocket to another: a small, quiet object
that asks whoever holds it to slow down for a moment. There are no lamps, no
warm rooms, and no kettles here — just the stone, the hand, and the pause.

## Why this text

Gratitude that is spoken can sound performed; gratitude that is handed over
can be felt. The stone works because it does nothing — it only has weight,
and weight is honest. The note thanks the reader the same way: not with a
speech, but by passing along something small that was carried a long time
and is now theirs to carry.

## The text

> My grandfather kept a smooth stone in his pocket. Not for luck, for the weight of it. When the day got loud, he would close his hand around it, and remember that some things do not need to hurry.
>
> Here. It is yours now.
>
> This is my thank-you, not in words, but in weight. A cool, quiet thing, held gently for a long time, passed from one pocket to another.
>
> Put it in yours. The day can wait a moment.

401 Unicode code points, 401 bytes, 80 words — inside the 1–1000 gate.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. It needs no network access and is fully
deterministic: the same text is produced on every run. Before writing, the
program asserts the 1–1000 code-point gate and that the text is not only
whitespace; after writing, it verifies the file by reading it back and
comparing it exactly, including the code-point count and the byte length.

## License

MIT — see LICENSE.
