export type HighlightSeg = { text: string; code: string }

/** 极点五笔86 词组/单字编码（与 wubi86_jidian 一致） */
export const HIGHLIGHT_LINES: HighlightSeg[][] = [
  [
    { text: '快捷', code: 'nnrg' },
    { text: '添加', code: 'iglk' },
    { text: '自造词', code: 'tfyn' }
  ],
  [
    { text: '候选', code: 'whtf' },
    { text: '排序', code: 'rdyc' }
  ],
  [
    { text: '用户词', code: 'eyyn' },
    { text: '同步', code: 'mghi' }
  ],
  [
    { text: '各', code: 'tkf' },
    { text: '平台', code: 'guck' },
    { text: '同步', code: 'mghi' }
  ],
  [
    { text: '专注', code: 'fniy' },
    { text: '五笔', code: 'ggtt' },
    { text: '输入', code: 'lwty' }
  ]
]
