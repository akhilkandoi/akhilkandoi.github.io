---
title: "Blink-to-speech communication"
tech: ["PyTorch", "Hugging Face", "MediaPipe"]
result: "26.7% fewer blinks per sentence on average, up to 44.9%."
---

#### Background

People who are paralyzed can communicate by blinking, but long sentences tire their eyes.

#### Solution

A webcam system that turns blinks into speech and shortens sentences with sign language grammar, so fewer blinks are needed. Unpublished research.

#### Build notes

- ASL topic-comment grammar compression to ease eye fatigue.
- Webcam pipeline: MediaPipe EAR, Morse decoding, Trie suggestions, offline TTS and 10 duration-coded gestures.
- Flan-T5-small fine-tuned on 21K sign language grammar–English pairs: 54.64 BLEU, 97.67 BERTScore, 133 ms per sentence.
- Chosen from three T5 variants for 29–52% lower CPU latency at comparable quality.
