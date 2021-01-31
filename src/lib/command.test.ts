import { Command, parse } from './command';
import { ACTIONS } from './constants';

describe('lib/command', () => {
  describe('Parse the command', () => {
    it('Parse the new canvas action', () => {
      expect(parse('C 18 12')).toStrictEqual({
        type: ACTIONS.NEW_CANVAS,
        payload: {
          width: 18,
          height: 12,
        },
      });
    });

    it('Parse the draw line action', () => {
      expect(parse('L 2 13 18 13')).toStrictEqual({
        type: ACTIONS.DRAW_LINE,
        payload: {
          from: { x: 1, y: 12 },
          to: { x: 17, y: 12 },
        },
      });
    });

    it('Parse the draw rectangle action', () => {
      expect(parse('R 2 13 18 16')).toStrictEqual({
        type: ACTIONS.DRAW_RECT,
        payload: {
          from: { x: 1, y: 12 },
          to: { x: 17, y: 15 },
        },
      });
    });

    it('Parse the fill color action, provided with color', () => {
      expect(parse('B 12 5 o')).toStrictEqual({
        type: ACTIONS.BUCKET_FILL,
        payload: {
          origin: { x: 11, y: 4 },
          color: 'o',
        },
      });
    });

    it('Parse the fill color action, but color is not provided', () => {
      expect(parse('B 12 5')).toStrictEqual({
        type: ACTIONS.BUCKET_FILL,
        payload: {
          origin: { x: 11, y: 4 },
          color: ' ',
        },
      });
    });

    it('Parse the quit action', () => {
      expect(parse('Q')).toStrictEqual({ type: ACTIONS.QUIT });
    });

    it('Throw error because no command could be matched', () => {
      expect(() => parse('Z 18 12')).toThrow('Invalid command');
    });

    it('Throw error because floating point is not accepted', () => {
      expect(() => parse('C 18 12.1')).toThrow('Invalid command');
    });
  });
});
