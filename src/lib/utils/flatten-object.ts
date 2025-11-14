type Primitive = string | number | boolean | null | undefined;

type Flattened = {
  [key: string]: Primitive | Flattened;
};

export function flattenObject<T extends Flattened>(
  obj: T,
  path: string[] = [],
): Record<string, Primitive> {
  const result: Record<string, Primitive> = {};

  for (const [key, value] of Object.entries(obj)) {
    const currentPath = [...path, key];
    const joinedPath = currentPath.join(".");

    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      const nested = flattenObject(value, currentPath);
      Object.assign(result, nested);
    } else if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null ||
      value === undefined
    ) {
      result[joinedPath] = value;
    } else {
      // You can optionally throw here to catch unsupported types
      // throw new Error(`Unsupported value for key: ${joinedPath}`);
    }
  }

  return result;
}
