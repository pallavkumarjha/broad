import { useCallback, useMemo, useState } from 'react';
import {
  CountryOption,
  DEFAULT_COUNTRY,
} from '../constants/countryCodes';
import {
  formatDigitsWithGroups,
  sanitizeDigits,
  totalDigitsForGroups,
  buildPlaceholder,
  resolveGroups,
} from '../utils/phone';

interface UsePhoneInputParams {
  country?: CountryOption;
  digits?: string;
}

interface UsePhoneInputResult {
  country: CountryOption;
  digits: string;
  formatted: string;
  canSubmit: boolean;
  placeholder: string;
  dialedNumber: string;
  onChange: (value: string) => void;
  onSelectCountry: (option: CountryOption) => void;
}

export const usePhoneInput = (
  initial: UsePhoneInputParams = {}
): UsePhoneInputResult => {
  const initialCountry = initial.country ?? DEFAULT_COUNTRY;
  const initialGroups = resolveGroups(initialCountry.groups);
  const initialMaxDigits = totalDigitsForGroups(initialGroups);
  const initialDigits = sanitizeDigits(initial.digits ?? '', initialMaxDigits);

  const [country, setCountry] = useState<CountryOption>(initialCountry);
  const [digits, setDigits] = useState(initialDigits);

  const groups = useMemo(() => resolveGroups(country.groups), [country]);

  const targetLength = useMemo(
    () => totalDigitsForGroups(groups),
    [groups]
  );

  const formatted = useMemo(
    () => formatDigitsWithGroups(digits, groups),
    [digits, groups]
  );

  const onChange = useCallback(
    (value: string) => {
      setDigits(sanitizeDigits(value, targetLength));
    },
    [targetLength]
  );

  const onSelectCountry = useCallback((option: CountryOption) => {
    setCountry(option);
    setDigits((prev) => {
      const resolved = resolveGroups(option.groups);
      const nextLength = totalDigitsForGroups(resolved);
      const sanitized = sanitizeDigits(prev, nextLength);
      return sanitized;
    });
  }, []);

  const canSubmit = digits.length === targetLength;
  const placeholder = country.example ?? buildPlaceholder(groups);
  const dialedNumber = digits.length
    ? `${country.dialCode} ${formatted}`.trim()
    : country.dialCode;

  return {
    country,
    digits,
    formatted,
    canSubmit,
    placeholder,
    dialedNumber,
    onChange,
    onSelectCountry,
  };
};
