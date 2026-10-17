/** Exact captured PSBC1905 July2022 reference images; no approved PDF bytes or clinical answers. Pure source/fixture metadata only. */
export const ANTENATAL_RASTER_FIXTURE='cih-antenatal-july2022-captured-raster'
export const ANTENATAL_RASTER_CHART='900320'
export const ANTENATAL_RASTER_PEER_CHART='900323'
export const ANTENATAL_RASTER_TITLE='British Columbia Antenatal Record Part (1&2) (Form)'
export const ANTENATAL_RASTER_PAGES=[
  {
    "id": "part1",
    "label": "Part 1 — Page 1",
    "width": 1275,
    "height": 1807,
    "sha256": "61ecff8ee9a7cca8860c762b54b33acc79cc75bb1fa805be8ddc7d4452f00b92",
    "attachmentId": "292914704",
    "sourcePath": "/workspace/scratch/cih-review/birth-clinical157-individual-original-review/012-292914687-292914704.png",
    "filename": "part1.png"
  },
  {
    "id": "reference1",
    "label": "Reference Page 1",
    "width": 1266,
    "height": 1758,
    "sha256": "987873d4153d397bad393fa0c568ef7ca76049ff57f041dfd0813ba8a7bedb15",
    "attachmentId": "292914697",
    "sourcePath": "/workspace/scratch/cih-review/birth-clinical157-individual-original-review/013-292914687-292914697.png",
    "filename": "reference1.png"
  },
  {
    "id": "part2",
    "label": "Part 2 — Page 2",
    "width": 1278,
    "height": 1766,
    "sha256": "c368144431c23b07c9c48cdf7638e80584023f7d29b19f9bbf4f4b91a5acc391",
    "attachmentId": "292914706",
    "sourcePath": "/workspace/scratch/cih-review/birth-clinical157-individual-original-review/014-292914687-292914706.png",
    "filename": "part2.png"
  },
  {
    "id": "reference2",
    "label": "Reference Page 2",
    "width": 1262,
    "height": 1714,
    "sha256": "49ed4ad735236666bf921235b811ec9d96427dec0277da9c8bee5841c3bbbdd5",
    "attachmentId": "292914708",
    "sourcePath": "/workspace/scratch/cih-review/birth-clinical157-individual-original-review/015-292914687-292914708.png",
    "filename": "reference2.png"
  }
] as const
export type AntenatalRasterPageId=typeof ANTENATAL_RASTER_PAGES[number]['id']
export const ANTENATAL_RASTER_EDITION='Captured PSBC1905 July2022 reference raster; source292914687v12 title In Progress / metadata02.31.23 Complete retained separately.'
export const ANTENATAL_RASTER_NOTICE='These are source reference captures, including original instructional red boxes and capture cropping. They are not the approved fillable PDF. Only explicitly supplied fictional administrative marks are saved. No clinical answers, EPDS scores, signature authorization or delivery.'
export const isAntenatalRasterPage=(id:unknown):id is AntenatalRasterPageId=>ANTENATAL_RASTER_PAGES.some(page=>page.id===id)
