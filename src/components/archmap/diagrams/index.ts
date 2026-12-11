import type { Layout, View } from '../types';
import { parseDiagram } from '../parse';

import system from './system/system.layout';
import systemMd from './system/system.md?raw';
import deployment from './deployment/deployment.layout';
import deploymentMd from './deployment/deployment.md?raw';
import imageBuild from './image-build/image-build.layout';
import imageBuildMd from './image-build/image-build.md?raw';
import runtime from './runtime/runtime.layout';
import runtimeMd from './runtime/runtime.md?raw';
import fullMap from './full-map/full-map.layout';
import fullMapMd from './full-map/full-map.md?raw';
import loop from './loop/loop.layout';
import loopMd from './loop/loop.md?raw';

const view = (layout: Layout, md: string): View => ({ ...layout, ...parseDiagram(md, layout.id) });

// The carousel, in tab order.
export const views: View[] = [
  view(system, systemMd),
  view(deployment, deploymentMd),
  view(imageBuild, imageBuildMd),
  view(runtime, runtimeMd),
  view(fullMap, fullMapMd),
];

// The Loop diagram is shown where the page explains how a Loop works, so it sits apart from the carousel.
export const loopView: View = view(loop, loopMd);
