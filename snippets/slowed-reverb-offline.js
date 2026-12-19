// Minimal zero-upload browser Slowed + Reverb offline renderer (MIT)
export async function renderSlowedReverb(audioBuffer, { rate = 0.86, wet = 0.28, decaySec = 2.2 } = {}) {
  const sampleRate = audioBuffer.sampleRate;
  const outFrames = Math.ceil(audioBuffer.length / rate + sampleRate * decaySec);
  const ctx = new OfflineAudioContext(2, outFrames, sampleRate);

  const src = ctx.createBufferSource();
  src.buffer = audioBuffer;
  src.playbackRate.value = rate;

  const irLen = Math.floor(sampleRate * decaySec);
  const ir = ctx.createBuffer(2, irLen, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = ir.getChannelData(ch);
    for (let i = 0; i < irLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.4);
    }
  }

  const convolver = ctx.createConvolver();
  convolver.buffer = ir;
  const dryGain = ctx.createGain();
  const wetGain = ctx.createGain();
  dryGain.gain.value = 1 - wet * 0.45;
  wetGain.gain.value = wet;

  src.connect(dryGain).connect(ctx.destination);
  src.connect(convolver).connect(wetGain).connect(ctx.destination);
  src.start(0);
  return await ctx.startRendering();
}
