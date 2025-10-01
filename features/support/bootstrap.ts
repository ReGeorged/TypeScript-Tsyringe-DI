import "reflect-metadata";
declare global {
  // augment globalThis so TypeScript knows about this flag
  var experimentalDecorators: boolean | undefined;
}

globalThis.experimentalDecorators = true;

import "../../src/registry"
