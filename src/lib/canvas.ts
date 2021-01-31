import { logger, swap } from './helper';

const log = logger('canvas');

export type Color = string;

export type Tile = Color;

export type Coordinate = {
  x: number;
  y: number;
};

export type Dimension = {
  width: number;
  height: number;
};

export type Line = {
  from: Coordinate;
  to: Coordinate;
};

export type Rectangle = {
  from: Coordinate;
  to: Coordinate;
};

export type BucketFill = {
  origin: Coordinate;
  color: Color;
};

export class Canvas {
  #tiles: Tile[][] = [];
  #width = 0;
  #height = 0;

  constructor(tiles?: Tile[][]) {
    if (tiles) {
      this.#tiles = tiles;
      this.#width = tiles[0].length;
      this.#height = tiles.length;
    }
  }

  get tiles() {
    return this.#tiles;
  }

  get width() {
    return this.#width;
  }

  get height() {
    return this.#height;
  }

  isCreated(): boolean {
    return this.#tiles.length > 0;
  }

  isOutOfRange(point: Coordinate): boolean {
    return point.x < 0 || point.x >= this.#width || point.y < 0 || point.y >= this.#height;
  }

  create({ width, height }: Dimension): void {
    log('Creating new canvas...');

    if (width < 1) {
      throw new Error('Failed to create canvas: "width" must be >= 1');
    }
    if (height < 1) {
      throw new Error('Failed to create canvas: "height" must be >= 1');
    }

    this.#width = width;
    this.#height = height;
    this.#tiles = [];
    for (let y = 0; y < height; y++) {
      const row: Tile[] = [];
      for (let x = 0; x < width; x++) {
        row.push(' ');
      }
      this.#tiles.push(row);
    }
  }

  drawLine({ from, to }: Line): void {
    log('Drawing line...');

    if (!this.isCreated()) {
      throw new Error('Failed to draw line: The canvas is not created yet');
    }

    for (const point of [from, to]) {
      if (this.isOutOfRange(point)) {
        throw new Error(`Failed to draw line: Point (${point.x + 1}, ${point.y + 1}) is outside the canvas`);
      }
    }

    // Draw the horizontal line.
    if (from.y === to.y) {
      if (from.x > to.x) {
        [from, to] = swap([from, to]);
      }
      for (let x = from.x; x <= to.x; x++) {
        this.#tiles[from.y][x] = 'x';
      }
      return;
    }

    // Draw the veritical line.
    if (from.x === to.x) {
      if (from.y > to.y) {
        [from, to] = swap([from, to]);
      }
      for (let y = from.y; y <= to.y; y++) {
        this.#tiles[y][from.x] = 'x';
      }
      return;
    }

    throw new Error('Failed to draw line: Only horizonal and vertical lines are supported currently');
  }

  drawRect({ from, to }: Rectangle): void {
    log('Drawing rectangle...');

    if (!this.isCreated()) {
      throw new Error('Failed to draw rectangle: The canvas is not created yet');
    }

    for (const point of [from, to]) {
      if (this.isOutOfRange(point)) {
        throw new Error(`Failed to draw rectangle: Point (${point.x + 1}, ${point.y + 1}) is outside the canvas`);
      }
    }

    const corners: { [key: string]: Coordinate } = {
      topLeft: {
        x: from.x < to.x ? from.x : to.x,
        y: from.y < to.y ? from.y : to.y,
      },
      topRight: {
        x: from.x > to.x ? from.x : to.x,
        y: from.y < to.y ? from.y : to.y,
      },
      bottomLeft: {
        x: from.x < to.x ? from.x : to.x,
        y: from.y > to.y ? from.y : to.y,
      },
      bottomRight: {
        x: from.x > to.x ? from.x : to.x,
        y: from.y > to.y ? from.y : to.y,
      },
    };

    this.drawLine({ from: corners.topLeft, to: corners.topRight });
    this.drawLine({ from: corners.topLeft, to: corners.bottomLeft });
    this.drawLine({ from: corners.bottomLeft, to: corners.bottomRight });
    this.drawLine({ from: corners.topRight, to: corners.bottomRight });
  }

  fillColor({ origin, color }: BucketFill): void {
    log('Filling color...');

    if (!this.isCreated()) {
      throw new Error('Failed to fill color: The canvas is not created yet');
    }

    if (this.isOutOfRange(origin)) {
      throw new Error(`Failed to fill color: Point (${origin.x + 1}, ${origin.y + 1}) is outside the canvas`);
    }

    this.floodFillColor({ origin, color }, this.#tiles[origin.y][origin.x]);
  }

  paint(): void {
    log('Painting...');
    if (!this.isCreated()) {
      throw new Error('Failed to paint: The canvas is not created yet');
    }

    log(this.#tiles);
    this.paintTopBottomBorder();
    this.paintRows();
    this.paintTopBottomBorder();
  }

  private paintTopBottomBorder() {
    for (let x = 0; x < this.#width + 2; x++) {
      process.stdout.write('-');
    }
    process.stdout.write('\n');
  }

  private paintRows() {
    for (let y = 0; y < this.#height; y++) {
      const row = this.#tiles[y];
      for (let x = -1; x <= this.#width; x++) {
        if (x === -1 || x === this.#width) {
          process.stdout.write('|');
        } else {
          process.stdout.write(row[x]);
        }
      }
      process.stdout.write('\n');
    }
  }

  private floodFillColor({ origin: { x, y }, color }: BucketFill, replaceTarget: Color) {
    if (this.isOutOfRange({ x, y })) {
      return;
    }

    // Stop the recursion because it hits the wall.
    const currentColor = this.#tiles[y][x];
    if (currentColor === color || currentColor !== replaceTarget) {
      return;
    }

    this.#tiles[y][x] = color;

    // Fill the surrounding tiles.
    this.floodFillColor({ origin: { x: x - 1, y }, color }, replaceTarget);
    this.floodFillColor({ origin: { x: x + 1, y }, color }, replaceTarget);
    this.floodFillColor({ origin: { x, y: y - 1 }, color }, replaceTarget);
    this.floodFillColor({ origin: { x, y: y + 1 }, color }, replaceTarget);
  }
}
