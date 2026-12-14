---
title: "Assembling genome maps with XOR instead of dynamic programming"
description: How BGM turns optical mapping reads into bit strings and assembles them with XOR, what worked on simulated data, and why real data broke it.
slug: optical-map-assembly
date: 2022-11-10
---

# Assembling genome maps with XOR instead of dynamic programming

*Written in December 2026, looking back · Tags: optical mapping, genomics, C++, algorithms, open source*

Optical mapping reads, called rmaps, don't give you DNA letters. They give you the positions of short marker sites along a long DNA molecule, often hundreds of kilobases long. Assemble enough of them and you get a consensus map of a whole chromosome. The usual way to compare two rmaps was dynamic programming with backtracking: accurate, but slow.

During my B.Sc. thesis at Warsaw University of Technology, together with Robert Nowak, I tried a different trade-off: give up some precision and turn every rmap into a string of bits, so that the expensive comparison becomes a CPU instruction.

```text
A:   0100100001001000
B:         00010010000110
XOR:       0000000000        0 differences on 10 overlapping bits
```

[Continue reading →](/blog/optical-map-assembly/){ .blog-link .blog-link--open } [arXiv paper ↗](https://arxiv.org/abs/2210.06865){ .blog-link } [BGM_assembler ↗](https://github.com/przestaw/BGM_assembler){ .blog-link } [Share on LinkedIn ↗](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fprzestaw.github.io%2Fblog%2Foptical-map-assembly%2F){ .blog-link }
{ .blog-links }

<!-- more -->

## The method

The assembler, BGM, follows the classic overlap–layout–consensus scheme in four steps:

1. **Quantization.** The genome is cut into equal fragments called quants, for example 1000 bp. A bit is 1 if the quant contains at least one marker, 0 otherwise.
2. **Overlap detection.** For each pair of rmaps, one bit string slides along the other and the overlapping part is XORed. Every 1 in the result is a disagreement, so the best overlap is the shift with the lowest share of differences.
3. **Layout.** Overlaps above a difference threshold are discarded and rmaps fully contained in others are removed. The rest form a graph: paths become contigs, cycles are broken.
4. **Consensus.** Along each contig, every position takes the majority bit. A tie becomes 1, because losing a real marker hurts more than adding a false one. The whole pass can be repeated a few times ("folds").

## What worked and what didn't

On simulated, error-free data from E. coli and C. elegans, BGM rebuilt whole-genome maps and needed less coverage than the dynamic programming tool. With both run on a single thread, it finished around 80 times faster on the datasets we tested. Both implementations still compare pairs of maps; the speedup was measured on the tested datasets.

Real data was a different story. On a real A. baumannii dataset I could not produce valid contigs. A flipped bit handles a false or missing marker, but bits cannot stretch: sizing errors and stretched molecules shift whole runs of the bit string, and the method has no way to absorb that. Our conclusion in the paper was that the approach suits low-error data, such as aligning contigs, better than raw optical maps.

## Paper and code

The paper is on arXiv, and the code – a C++17 library, a command-line assembler and a Python module – is on GitHub.

- Paper: P. Stawczyk, R. Nowak, *Fast genomic optical map assembly algorithm using binary representation*, [arXiv:2210.06865](https://arxiv.org/abs/2210.06865)
- Code: [przestaw/BGM_assembler](https://github.com/przestaw/BGM_assembler)

[All posts](../index.md){ .blog-link } [Next post →](2026-11-23-robust-training.md){ .blog-link }
{ .blog-links .blog-pager }
