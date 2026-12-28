/**
 * @file Ambient types for the list of SDK packages, which is Eleventy data
 *   and so is JavaScript.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 */

declare module '*/sdkPackages.mjs' {
  const packages: { name: string; what: string }[];
  export default packages;
}
