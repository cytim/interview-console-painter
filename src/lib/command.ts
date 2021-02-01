import { createInterface } from 'readline';
import { ACTIONS } from './constants';
import { BucketFill, Coordinate, Dimension, Line, Rectangle } from './canvas';
import { logger } from './helper';

const log = logger('command');

export type NewCanvasCommand = {
  type: string;
  payload: Dimension;
};

export type DrawLineCommand = {
  type: string;
  payload: Line;
};

export type DrawRectCommand = {
  type: string;
  payload: Rectangle;
};

export type FillColorCommand = {
  type: string;
  payload: BucketFill;
};

export type QuitCommand = {
  type: string;
};

export type Command = NewCanvasCommand | DrawLineCommand | DrawRectCommand | FillColorCommand | QuitCommand;

/**
 * Print the available commands.
 */
const printHelp = () => {
  console.log(`
[Command]                 [Description]
C <w> <h>              -  Create a new canvas of width w and height h.
L <x1> <y1> <x2> <y2>  -  Create a new line from (x1, y1) to (x2, y2). Currently only horizontal or
                          vertical lines are supported. Horizontal and vertical lines will be drawn
                          using the 'x' character.
R <x1> <y1> <x2> <y2>  -  Create a new rectangle, whose upper left corner is (x1, y1) and lower
                          right corner is (x2, y2). Horizontal and vertical lines will be drawn
                          using the 'x' character.
B <x> <y> [c]          -  Fill the entire area connected to (x, y) with "colour" c. The behavior of
                          this is the same as that of the "bucket fill" tool in paint programs.
Q                      -  Quit the program.
`);
};

/**
 * Parse the user input into a command object.
 */
export const parse = (cmd: string): Command => {
  cmd = cmd.trim();
  log(`Parsing the user input: [${cmd}]`);

  // Command: Create canvas.
  let matches = cmd.match(/^C\s+(\d+)\s+(\d+)$/i);
  if (matches) {
    log(`Command matched: ${ACTIONS.NEW_CANVAS}`);
    const width = parseInt(matches[1]);
    const height = parseInt(matches[2]);
    return <NewCanvasCommand>{
      type: ACTIONS.NEW_CANVAS,
      payload: { width, height },
    };
  }

  // Command: Draw line.
  matches = cmd.match(/^L\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)$/i);
  if (matches) {
    log(`Command matched: ${ACTIONS.DRAW_LINE}`);
    const from: Coordinate = {
      x: parseInt(matches[1]) - 1,
      y: parseInt(matches[2]) - 1,
    };
    const to: Coordinate = {
      x: parseInt(matches[3]) - 1,
      y: parseInt(matches[4]) - 1,
    };
    return <DrawLineCommand>{
      type: ACTIONS.DRAW_LINE,
      payload: { from, to },
    };
  }

  // Command: Draw Rect.
  matches = cmd.match(/^R\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)$/i);
  if (matches) {
    log(`Command matched: ${ACTIONS.DRAW_RECT}`);
    const from: Coordinate = {
      x: parseInt(matches[1]) - 1,
      y: parseInt(matches[2]) - 1,
    };
    const to: Coordinate = {
      x: parseInt(matches[3]) - 1,
      y: parseInt(matches[4]) - 1,
    };
    return <DrawRectCommand>{
      type: ACTIONS.DRAW_RECT,
      payload: { from, to },
    };
  }

  // Command: Fill color.
  matches = cmd.match(/^B\s+(\d+)\s+(\d+)(\s+(\w))?$/i);
  if (matches) {
    log(`Command matched: ${ACTIONS.BUCKET_FILL}`);
    const origin: Coordinate = {
      x: parseInt(matches[1]) - 1,
      y: parseInt(matches[2]) - 1,
    };
    const color = matches[4] || ' ';
    return <FillColorCommand>{
      type: ACTIONS.BUCKET_FILL,
      payload: { origin, color },
    };
  }

  // Command: Quit.
  if (cmd.toUpperCase() === 'Q') {
    log(`Command matched: ${ACTIONS.QUIT}`);
    return <QuitCommand>{
      type: ACTIONS.QUIT,
    };
  }

  throw new Error(`Invalid command: [${cmd}]`);
};

/**
 * Prompt the user to enter a command.
 */
export const prompt = async (): Promise<Command> => {
  log('Asking the user for the next command...');

  printHelp();

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const cmd = await new Promise<string>((resolve) =>
    rl.question('enter command: ', (answer) => {
      rl.close();
      resolve(answer);
    })
  );
  log(`Received command from user: [${cmd}]`);

  return parse(cmd);
};
