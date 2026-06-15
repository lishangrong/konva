import { Konva } from './_FullInternals';

export default Konva;

// CommonJS compatibility - allows `require('konva')` without `.default`
declare var module: any;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Konva;
  module.exports.default = Konva;
}
