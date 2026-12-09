export function createToolMetadata(
  title: string,
  description: string,
  path?: string
) {
  return {
    // Root layout template appends "| Goodfolk Toolbox"; do not add it here
    // or titles render with the suffix duplicated.
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
  };
}
