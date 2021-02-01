import { Canvas } from './lib/canvas';
import { Command, DrawLineCommand, DrawRectCommand, FillColorCommand, NewCanvasCommand, prompt } from './lib/command';
import { ACTIONS } from './lib/constants';
import { logger } from './lib/helper';

const log = logger('main');

type Context = {
  canvas: Canvas;
};

/**
 * Run the corresponding action for each command.
 */
export const dispatchAction = (cmd: Command, { canvas }: Context) => {
  log('Dispatching command: %j', cmd);
  switch (cmd.type) {
    case ACTIONS.NEW_CANVAS:
      canvas.create((<NewCanvasCommand>cmd).payload);
      break;
    case ACTIONS.DRAW_LINE:
      canvas.drawLine((<DrawLineCommand>cmd).payload);
      break;
    case ACTIONS.DRAW_RECT:
      canvas.drawRect((<DrawRectCommand>cmd).payload);
      break;
    case ACTIONS.BUCKET_FILL:
      canvas.fillColor((<FillColorCommand>cmd).payload);
      break;
    case ACTIONS.QUIT:
      process.exit(0);
    default:
      throw new Error('Unknown command');
  }
};

/**
 * The main loop to control the interaction between the user and the program.
 */
export const painter = async (ctx: Context, n?: number) => {
  let msg: string | null = null;

  // Re-prompt the user for the next command
  while (n == null ? true : n-- > 0) {
    log('Next iteration');

    if (!process.env.DEBUG) {
      console.clear();
    }

    if (ctx.canvas.isCreated()) {
      ctx.canvas.paint();
    }

    if (msg) {
      console.log('❗❗❗ ' + msg + ' ❗❗❗');
    } else {
      console.log();
    }

    try {
      const cmd = await prompt();
      dispatchAction(cmd, ctx);
      msg = null;
    } catch (err) {
      log('Caught error from reading command:', err.message);
      msg = err.message;
    }
  }
};
