const DEFAULT_GROUPS = [3, 3, 4];

export const sanitizeDigits = (value: string, maxLength: number): string => {
  return value.replace(/\D/g, '').slice(0, maxLength);
};

export const resolveGroups = (groups?: number[]): number[] => {
  if (groups && groups.length > 0) {
    return groups;
  }
  return DEFAULT_GROUPS;
};

export const formatDigitsWithGroups = (digits: string, groups?: number[]): string => {
  const resolvedGroups = resolveGroups(groups);
  let offset = 0;
  const segments: string[] = [];

  for (const length of resolvedGroups) {
    if (digits.length <= offset) {
      break;
    }

    const slice = digits.slice(offset, offset + length);
    if (slice.length > 0) {
      segments.push(slice);
    }

    offset += length;
  }

  return segments.join(' ');
};

export const totalDigitsForGroups = (groups?: number[]): number => {
  return resolveGroups(groups).reduce((total, segment) => total + segment, 0);
};

export const buildPlaceholder = (groups?: number[]): string => {
  return resolveGroups(groups)
    .map((length) => '0'.repeat(length))
    .join(' ');
};

export const defaultGroups = DEFAULT_GROUPS;
