import { SinonStub, stub } from 'sinon';
import { Canvas } from './lib/canvas';
import * as command from './lib/command';
import { ACTIONS } from './lib/constants';
import { painter } from './main';

const expectPaintFlow = (
  payload: any,
  consoleClearStub: SinonStub,
  consoleLogStub: SinonStub,
  canvasMethodStub: SinonStub
) => {
  expect(consoleClearStub.calledOnce).toBe(true);

  expect(consoleLogStub.calledOnce).toBe(true);
  expect(consoleLogStub.getCall(0).args).toStrictEqual([]);

  expect(canvasMethodStub.calledOnce).toBe(true);
  expect(canvasMethodStub.getCall(0).args).toStrictEqual([payload]);
};

describe('main', () => {
  let consoleClearStub: SinonStub;
  let consoleLogStub: SinonStub;
  let promptCommandStub: SinonStub;

  beforeEach(() => {
    consoleClearStub = stub(console, 'clear');
    consoleLogStub = stub(console, 'log');
    promptCommandStub = stub(command, 'prompt');
  });

  afterEach(() => {
    consoleClearStub.restore();
    consoleLogStub.restore();
    promptCommandStub.restore();
  });

  it('Create a new canvase', async () => {
    const payload = { width: 15, height: 8 };
    promptCommandStub.returns(Promise.resolve({ type: ACTIONS.NEW_CANVAS, payload }));

    const canvas = new Canvas();
    const canvasCreateStub = stub(canvas, 'create');

    await painter({ canvas }, 1);
    expectPaintFlow(payload, consoleClearStub, consoleLogStub, canvasCreateStub);
  });

  it('Draw a line', async () => {
    const payload = { from: { x: 2, y: 12 }, to: { x: 15, y: 12 } };
    promptCommandStub.returns(Promise.resolve({ type: ACTIONS.DRAW_LINE, payload }));

    const canvas = new Canvas();
    const canvasDrawLineStub = stub(canvas, 'drawLine');

    await painter({ canvas }, 1);
    expectPaintFlow(payload, consoleClearStub, consoleLogStub, canvasDrawLineStub);
  });

  it('Draw a rectangle', async () => {
    const payload = { from: { x: 2, y: 12 }, to: { x: 15, y: 18 } };
    promptCommandStub.returns(Promise.resolve({ type: ACTIONS.DRAW_RECT, payload }));

    const canvas = new Canvas();
    const canvasDrawRectStub = stub(canvas, 'drawRect');

    await painter({ canvas }, 1);
    expectPaintFlow(payload, consoleClearStub, consoleLogStub, canvasDrawRectStub);
  });

  it('Fill color', async () => {
    const payload = { origin: { x: 2, y: 12 }, color: 'o' };
    promptCommandStub.returns(Promise.resolve({ type: ACTIONS.BUCKET_FILL, payload }));

    const canvas = new Canvas();
    const canvasFillColorStub = stub(canvas, 'fillColor');

    await painter({ canvas }, 1);
    expectPaintFlow(payload, consoleClearStub, consoleLogStub, canvasFillColorStub);
  });

  it('Quit', async () => {
    promptCommandStub.returns(Promise.resolve({ type: ACTIONS.QUIT }));

    const processExitStub = stub(process, 'exit');

    const canvas = new Canvas();
    await painter({ canvas }, 1);

    expect(processExitStub.getCall(0).args).toStrictEqual([0]);

    processExitStub.restore();
  });
});
