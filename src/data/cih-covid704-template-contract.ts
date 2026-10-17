/** Pure retained2020 source identities; current v86 monitoring is a separate edition. */
export const COVID704_FIXTURE='cih-covid704-historical-testing-template'
export const COVID704_TARGET='900338',COVID704_FOREIGN='900339',COVID704_ENC='500001',COVID704_PRIOR='500000'
export const COVID704_DATE='2020.09.23'
export const COVID704_TEMPLATE={name:'COVID 19 TESTING ASSESSMENT',description:'COVID 19 TESTING ASSESSMENT',type:'TEMPLATE' as const}
/** Oxygen master label is visibly clipped in70472923; do not complete its unknown suffix. Units are blank in the source. */
export const COVID704_SLOTS=[{code:'2010',name:'TEMPERATURE',units:'Deg C'},{code:'76326',name:'OXYGEN SATURATION,PREDUCTAL-OXYGEN SATU…',units:''}]
export const COVID704_SOURCE={pageId:'70471875',pageVersion:'86',attachmentId:'70472923',attachmentVersion:'1',sha256:'f2475bd65b9569967cb7d27cf7196a5294ec0f75c3743aba4510ac23434d7006'}
export const COVID704_PATHS=['covid704Saved','covid704Committed','covid704ParentsRetained','covid704PeerRetained','covid704TemplateVisible','covid704GridTemperature','covid704GridOxygen'] as const
