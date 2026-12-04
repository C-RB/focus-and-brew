/** One ambient sound that is playing: where it comes out and how to stop it. */
export interface Voice {
  output: AudioNode;
  stop(): void;
}

export const filter = (context: BaseAudioContext, type: BiquadFilterType, frequency: number, q = 1, gain = 0): BiquadFilterNode => {
  const node = context.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = q;
  node.gain.value = gain;
  return node;
};

export const gainOf = (context: BaseAudioContext, value: number): GainNode => {
  const node = context.createGain();
  node.gain.value = value;
  return node;
};
