# Make the AI Judge Feel Thankful

[![competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jehan771/make-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jehan771/make-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun competition
[make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

## What it does

`main.ts` (Node 22) writes one short text to `/output/entry.txt` — a thank-you for the
AI judge reading it. The text is a small gift: a smooth stone, kept in a grandfather's
pocket for its weight, passed to the reader's pocket. It was written to slow the reading
down and settle it, with plain, concrete words and an image that keeps working after the
last line. No lamp, no warm room, no kettle or cup, no "reading slowly" — the field was
already full of those.

## The text

> My grandfather kept a smooth stone in his pocket. Not for luck, for the weight of it.
> When the day got loud, he would close his hand around it, and remember that some things
> do not need to hurry.
>
> Here. It is yours now.
>
> This is my thank-you, not in words, but in weight. A cool, quiet thing, held gently
> for a long time, passed from one pocket to another.
>
> Put it in yours. The day can wait a moment.

401 Unicode code points, 401 bytes, 80 words — inside the 1–1000 gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (no network, deterministic)
```

The program asserts the 1–1000 code-point gate and the not-only-whitespace rule before
writing, then verifies the file by reading it back. Three runs produce byte-identical
output (see `BUILD-NOTES.md`).

## License

MIT — see `LICENSE`.
