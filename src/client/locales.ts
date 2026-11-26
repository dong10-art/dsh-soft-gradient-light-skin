/** `settings.softGradient` namespace dictionaries for the sidebar switcher. */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'entry': '浅柔渐变皮肤',
  'panel.title': '选择主题',
  'panel.hint': '选中即时生效，选择会保存在此浏览器。',
  'select.label': '主题',
  'select.native': '原生默认（跟随系统外观）',
  'reset': '重置为原生',
  'theme.apricot': '奶白杏',
  'theme.mistblue': '浅雾蓝',
  'theme.mint': '薄荷奶绿',
  'theme.peach': '淡桃粉',
  'theme.taro': '浅芋紫',
  'theme.seasalt': '海盐灰',
  'theme.gooseyellow': '浅鹅黄',
  'theme.celadon': '浅青瓷',
  'theme.beanpaste': '浅豆沙',
} satisfies Record<string, string>

/** The namespace key union. */
export type SoftKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'entry': 'Soft gradient skin',
  'panel.title': 'Choose a theme',
  'panel.hint': 'Applies instantly; the choice is saved in this browser.',
  'select.label': 'Theme',
  'select.native': 'Native default (follow system appearance)',
  'reset': 'Reset to native',
  'theme.apricot': 'Milk apricot',
  'theme.mistblue': 'Mist blue',
  'theme.mint': 'Mint green',
  'theme.peach': 'Soft peach',
  'theme.taro': 'Light taro',
  'theme.seasalt': 'Sea salt grey',
  'theme.gooseyellow': 'Goose yellow',
  'theme.celadon': 'Pale celadon',
  'theme.beanpaste': 'Light bean paste',
} satisfies Record<SoftKey, string>
