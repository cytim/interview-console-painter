import debug from 'debug';

export const logger = (scope: string) => debug('console-painter:' + scope);

export const swap = <T>([a, b]: [T, T]): [T, T] => {
  return [b, a];
};
