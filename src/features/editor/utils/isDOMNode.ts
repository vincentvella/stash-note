/**
 * @param x - The element being tested
 * @returns Returns true if x is a DOM Node, false otherwise.
 */
export function isDOMNode(x: unknown): x is Node {
  return (
    typeof x === "object" &&
    x !== null &&
    "nodeType" in x &&
    typeof x.nodeType === "number"
  );
}
