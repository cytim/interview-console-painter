import debug from 'debug';

/**
 * Create a log function which prints scoped logs.
 */
export const logger = (scope: string) => debug('console-painter:' + scope);

/**
 * Swap 2 elements in the tuple.
 */
export const swap = <T>([a, b]: [T, T]): [T, T] => {
  return [b, a];
};
