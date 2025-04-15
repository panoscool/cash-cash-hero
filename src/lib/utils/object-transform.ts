export const objectToUpdate = <T>(
  updateData: Partial<T>,
  prefix?: string
): Record<string, unknown> => {
  return Object.entries(updateData).reduce(
    (acc, [key, value]) => {
      if (value === undefined) return acc;
      const newKey = prefix ? `${prefix}.${key}` : key;
      acc[newKey] = value;
      return acc;
    },
    {} as Record<string, unknown>
  );
};
