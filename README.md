# 1 Prompt Art — one painting, everyone paints it

[![make.fun competition](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/mikeytenji/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/rank.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/mikeytenji/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/reward.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)

Submission for the make.fun bounty "Make a short post about 1 Prompt Art, a
painting everyone paints together" by freigeist.

## What 1 Prompt Art is

1 Prompt Art (https://1prompt.art) is a single shared artwork built by
everyone. Each person contributes one prompt per day, an image AI paints that
prompt into the whole picture, and every stage is preserved as its own
moment. The painting is never finished by one hand — it keeps growing, one
prompt at a time.

## The video

The entry is a 14.5 second vertical video (1080x1920), animated frame by
frame with Python/PIL and encoded with ffmpeg (H.264 + AAC). It starts from
an empty framed canvas under the headline "ONE painting. EVERYONE paints
it.", then four prompts arrive one after another and are painted into the
same canvas while the viewer watches:

1. "a golden lizard in a black cap"
2. "a neon moon over Jakarta"
3. "a tiny rocket made of stars"
4. "rain of tiny umbrellas"

Every stage is labelled MOMENT 1 through MOMENT 4, mirroring how the real
painting saves each stage as its own moment. The closing frame invites the
viewer in — "Your prompt could be next. What would YOU add?" — with
#1PromptArt and 1prompt.art. A cheerful generated arpeggio plays underneath.

## The post

The video was posted natively on X from a public account with this text
(256 characters):

```text
ONE painting. EVERYONE paints it.
1 Prompt Art is one shared artwork: anyone adds one prompt a day, an image AI paints it into the whole picture, every stage saved as a moment.
What would YOU add?
#1PromptArt https://1prompt.art
makefun-rocker-medal-violin
```

## This repository

`POST.json` names the X post. `main.ts` validates that URL and copies the
file into the grader's output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
