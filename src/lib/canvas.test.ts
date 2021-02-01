import { Canvas, Tile } from './canvas';

describe('lib/canvas', () => {
  describe('Create canvas', () => {
    it('create the canvas from the constructor', () => {
      const tiles: Tile[][] = [
        [' ', ' ', ' '],
        [' ', ' ', ' '],
      ];
      const canvas = new Canvas(tiles);
      expect(canvas.isCreated()).toBe(true);
      expect(canvas.width).toBe(3);
      expect(canvas.height).toBe(2);
      expect(canvas.tiles).toStrictEqual(tiles);
    });

    it('create the canvas by the "reset" method', () => {
      const tiles: Tile[][] = [
        [' ', ' ', ' '],
        [' ', ' ', ' '],
      ];

      const canvas = new Canvas();
      expect(canvas.isCreated()).toBe(false);
      expect(canvas.width).toBe(0);
      expect(canvas.height).toBe(0);
      expect(canvas.tiles).toStrictEqual([]);

      canvas.create({ width: 3, height: 2 });
      expect(canvas.isCreated()).toBe(true);
      expect(canvas.width).toBe(3);
      expect(canvas.height).toBe(2);
      expect(canvas.tiles).toStrictEqual(tiles);
    });

    it('throw error because the canvas width must be >= 1', () => {
      const canvas = new Canvas();
      expect(() => canvas.create({ width: 0, height: 2 })).toThrow('Failed to create canvas: "width" must be >= 1');
    });

    it('throw error because the canvas height must be >= 1', () => {
      const canvas = new Canvas();
      expect(() => canvas.create({ width: 0, height: 2 })).toThrow('Failed to create canvas: "width" must be >= 1');
    });
  });

  describe('Draw line', () => {
    it('draw a point', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 2, y: 1 }, to: { x: 2, y: 1 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw the horizontal line from left to right', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 0, y: 1 }, to: { x: 5, y: 1 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        ['x', 'x', 'x', 'x', 'x', 'x'],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw the horizontal line from right to left', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 5, y: 1 }, to: { x: 0, y: 1 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        ['x', 'x', 'x', 'x', 'x', 'x'],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw the vertical line from top to bottom', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 2, y: 0 }, to: { x: 2, y: 3 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
      ]);
    });

    it('draw the vertical line from bottom to top', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 2, y: 3 }, to: { x: 2, y: 0 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
      ]);
    });

    it('draw the cross', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawLine({ from: { x: 0, y: 1 }, to: { x: 4, y: 1 } });
      canvas.drawLine({ from: { x: 2, y: 0 }, to: { x: 2, y: 2 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', 'x', ' ', ' ', ' '],
        ['x', 'x', 'x', 'x', 'x', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('throw error because the canvas is not created', () => {
      const canvas = new Canvas();
      expect(() => canvas.drawLine({ from: { x: 1, y: 1 }, to: { x: 2, y: 2 } })).toThrow(
        'Failed to draw line: The canvas is not created yet'
      );
    });

    it('throw error because the "from" is outside of the canvas', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.drawLine({ from: { x: 2, y: 0 }, to: { x: 0, y: 0 } })).toThrow(
        'Failed to draw line: Point (3, 1) is outside the canvas'
      );
    });

    it('throw error because the "to" is outside of the canvas', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.drawLine({ from: { x: 0, y: 0 }, to: { x: 0, y: 2 } })).toThrow(
        'Failed to draw line: Point (1, 3) is outside the canvas'
      );
    });

    it('throw error because slash is not supported', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.drawLine({ from: { x: 0, y: 0 }, to: { x: 1, y: 1 } })).toThrow(
        'Failed to draw line: Only horizontal and vertical lines are supported currently'
      );
    });
  });

  describe('Draw rectangle', () => {
    it('draw a point', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 2, y: 1 }, to: { x: 2, y: 1 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'x', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw a line', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 2, y: 2 }, to: { x: 5, y: 2 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'x', 'x', 'x', 'x'],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw the smallest rectangle (apart from a point)', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 2, y: 1 }, to: { x: 3, y: 2 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'x', 'x', ' ', ' '],
        [' ', ' ', 'x', 'x', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('draw the rectangle from top-left to bottom-right', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 0, y: 0 }, to: { x: 5, y: 3 } });
      expect(canvas.tiles).toStrictEqual([
        ['x', 'x', 'x', 'x', 'x', 'x'],
        ['x', ' ', ' ', ' ', ' ', 'x'],
        ['x', ' ', ' ', ' ', ' ', 'x'],
        ['x', 'x', 'x', 'x', 'x', 'x'],
      ]);
    });

    it('draw the rectangle from top-right to bottom-left', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 2, y: 0 }, to: { x: 0, y: 3 } });
      expect(canvas.tiles).toStrictEqual([
        ['x', 'x', 'x', ' ', ' ', ' '],
        ['x', ' ', 'x', ' ', ' ', ' '],
        ['x', ' ', 'x', ' ', ' ', ' '],
        ['x', 'x', 'x', ' ', ' ', ' '],
      ]);
    });

    it('draw the rectangle from bottom-left to top-right', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 1, y: 3 }, to: { x: 3, y: 1 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', 'x', 'x', 'x', ' ', ' '],
        [' ', 'x', ' ', 'x', ' ', ' '],
        [' ', 'x', 'x', 'x', ' ', ' '],
      ]);
    });

    it('draw the rectangle from bottom-right to top-left', () => {
      const canvas = new Canvas();
      canvas.create({ width: 6, height: 4 });
      canvas.drawRect({ from: { x: 5, y: 2 }, to: { x: 2, y: 0 } });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', 'x', 'x', 'x', 'x'],
        [' ', ' ', 'x', ' ', ' ', 'x'],
        [' ', ' ', 'x', 'x', 'x', 'x'],
        [' ', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('throw error because the canvas is not created', () => {
      const canvas = new Canvas();
      expect(() => canvas.drawRect({ from: { x: 1, y: 1 }, to: { x: 2, y: 2 } })).toThrow(
        'Failed to draw rectangle: The canvas is not created yet'
      );
    });

    it('throw error because the "from" is outside of the canvas', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.drawRect({ from: { x: 2, y: 0 }, to: { x: 0, y: 1 } })).toThrow(
        'Failed to draw rectangle: Point (3, 1) is outside the canvas'
      );
    });

    it('throw error because the "to" is outside of the canvas', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.drawRect({ from: { x: 0, y: 0 }, to: { x: 1, y: 2 } })).toThrow(
        'Failed to draw rectangle: Point (2, 3) is outside the canvas'
      );
    });
  });

  describe('Fill color', () => {
    it('fill the whole empty canvas', () => {
      const canvas = new Canvas();
      canvas.create({ width: 8, height: 6 });
      canvas.fillColor({ origin: { x: 3, y: 3 }, color: 'o' });
      expect(canvas.tiles).toStrictEqual([
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
      ]);
    });

    it('fill the connected area', () => {
      const canvas = new Canvas([
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'a', ' ', 'o', 'o', 'o', ' '],
        [' ', ' ', 'a', ' ', 'o', ' ', 'o', ' '],
        ['a', 'a', 'a', ' ', 'o', ' ', 'o', ' '],
        [' ', ' ', 'a', ' ', 'o', 'o', 'o', ' '],
        [' ', ' ', 'a', ' ', ' ', ' ', ' ', ' '],
      ]);
      canvas.fillColor({ origin: { x: 3, y: 3 }, color: 'o' });
      expect(canvas.tiles).toStrictEqual([
        ['o', 'o', 'o', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'a', 'o', 'o', 'o', 'o', 'o'],
        ['o', 'o', 'a', 'o', 'o', ' ', 'o', 'o'],
        ['a', 'a', 'a', 'o', 'o', ' ', 'o', 'o'],
        [' ', ' ', 'a', 'o', 'o', 'o', 'o', 'o'],
        [' ', ' ', 'a', 'o', 'o', 'o', 'o', 'o'],
      ]);
    });

    it('fill the bounded area', () => {
      const canvas = new Canvas([
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', ' ', 'b', ' '],
        ['a', 'a', 'a', ' ', 'b', ' ', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', ' ', ' ', ' ', ' '],
      ]);
      canvas.fillColor({ origin: { x: 5, y: 2 }, color: 'o' });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', 'o', 'b', ' '],
        ['a', 'a', 'a', ' ', 'b', 'o', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('fill the line', () => {
      const canvas = new Canvas([
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', ' ', 'b', ' '],
        ['a', 'a', 'a', ' ', 'b', ' ', 'b', ' '],
        [' ', ' ', 'a', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'a', ' ', ' ', ' ', ' ', ' '],
      ]);
      canvas.fillColor({ origin: { x: 2, y: 4 }, color: 'o' });
      expect(canvas.tiles).toStrictEqual([
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', 'o', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'o', ' ', 'b', ' ', 'b', ' '],
        ['o', 'o', 'o', ' ', 'b', ' ', 'b', ' '],
        [' ', ' ', 'o', ' ', 'b', 'b', 'b', ' '],
        [' ', ' ', 'o', ' ', ' ', ' ', ' ', ' '],
      ]);
    });

    it('throw error because the canvas is not created', () => {
      const canvas = new Canvas();
      expect(() => canvas.fillColor({ origin: { x: 1, y: 1 }, color: 'o' })).toThrow(
        'Failed to fill color: The canvas is not created yet'
      );
    });

    it('throw error because the "origin" is outside of the canvas', () => {
      const canvas = new Canvas([
        [' ', ' '],
        [' ', ' '],
      ]);
      expect(() => canvas.fillColor({ origin: { x: 2, y: 0 }, color: 'o' })).toThrow(
        'Failed to fill color: Point (3, 1) is outside the canvas'
      );
    });
  });

  describe('Paint', () => {
    it('follow the tiles to paint the canvas', () => {
      // Capture the stdout.
      const stdoutWrite = process.stdout.write;
      let content = '';
      process.stdout.write = (buffer: any, encoding?: any, cb?: any) => {
        content += buffer;
        cb && cb();
        return true;
      };

      const canvas = new Canvas([
        [' ', ' ', 'x', ' ', ' ', ' '],
        ['x', 'x', 'x', 'x', 'x', ' '],
        ['o', 'o', 'x', ' ', ' ', ' '],
        ['o', 'o', 'x', ' ', ' ', ' '],
      ]);
      canvas.paint();
      expect(content).toBe(`--------
|  x   |
|xxxxx |
|oox   |
|oox   |
--------
`);

      // Restore the stdout.
      process.stdout.write = stdoutWrite;
    });
  });

  it('throw error because the canvas is not created', () => {
    const canvas = new Canvas();
    expect(() => canvas.paint()).toThrow('Failed to paint: The canvas is not created yet');
  });
});
