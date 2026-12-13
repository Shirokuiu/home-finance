export const SIGN_CAPTURE_GROUP_INDEX = 1;

export const AmountRegex = {
  Sign: /^\s*([+-])/,
} as const;

export const DateInputFormatConfig = {
  Format: 'dd.MM.yyyy',
  Regex: {
    SeparatorNormalize: /,/g,
    SeparatorSpacesNormalize: /\s*\.\s*/g,
    FullDate: /^(\d{2})\.(\d{2})\.(\d{4})$/,
    DayMonth: /^(\d{2})\.(\d{2})$/,
    DayOnly: /^(\d{2})$/,
    DayYearWithoutMonth: /^(\d{2})\.\.(\d{4})$/,
  },
  GroupIndex: {
    Day: 1,
    Month: 2,
    Year: 3,
    YearWithoutMonth: 2,
  },
} as const;

export const ALL_TRANSACTION_CATEGORIES = 'CATEGORIES_ALL';
