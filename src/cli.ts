#!/usr/bin/env node

import { Canvas } from './lib/canvas';
import { painter } from './main';

painter({ canvas: new Canvas() }).catch(console.error);
