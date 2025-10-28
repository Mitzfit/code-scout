import PQueue from 'p-queue';

export const queue = new PQueue({ concurrency: 4, intervalCap: 15, interval: 1000 });
