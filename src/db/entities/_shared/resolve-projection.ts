export function resolveProjection<T extends Record<string, unknown>>({
  methodName,
  registry,
  projection,
}: {
  methodName: string;
  registry: T;
  projection?: unknown;
}): T[keyof T] {
  if (projection === undefined || projection === null) {
    throw new Error(`${methodName}: projection is required`);
  }
  const key = String(projection);
  if (!Object.hasOwn(registry, key)) {
    throw new Error(`${methodName}: unknown projection ${key}`);
  }
  return registry[key as keyof T];
}
