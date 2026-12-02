// 內容項目的 key（實際文案在 messages/*.json）。新增項目時兩邊都要加。
export const serviceKeys = ["development", "cloud", "consulting"] as const;
export const caseKeys = ["restaurant", "manufacturing", "education"] as const;
export const featuredCaseKeys = ["restaurant", "manufacturing"] as const;
export const listKeys = ["1", "2", "3"] as const;

export type ServiceKey = (typeof serviceKeys)[number];
export type CaseKey = (typeof caseKeys)[number];
