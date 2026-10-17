export const TB_COMPLEMENT_FIXTURES={'cih-tb-screening-not-eligible':'noteligible','cih-tb-screening-read-recall':'recall','cih-tb-screening-outprovince-pcp':'pcp','cih-tb-screening-initial-dataentry':'dataentry'} as const
export type TbComplementKind=typeof TB_COMPLEMENT_FIXTURES[keyof typeof TB_COMPLEMENT_FIXTURES]
