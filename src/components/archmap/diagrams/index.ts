import type { View } from '../types';
import { parseDiagram } from '../parse';

import deployment from './deployment/deployment.layout';
import imageBuild from './image-build/image-build.layout';
import runtime from './runtime/runtime.layout';
import fullMap from './full-map/full-map.layout';
import loop from './loop/loop.layout';
import loopMd from './loop/loop.md?raw';

// The static diagrams: three in the Architecture section, and the full map in the Appendix. Their text is in case-study/architecture.mdx and appendix.mdx.
export const diagrams = { deployment, 'image-build': imageBuild, runtime, 'full-map': fullMap };

// The Loop diagram has steps to click through, and its text is in loop.md.
export const loopView: View = { ...loop, ...parseDiagram(loopMd, loop.id) };
