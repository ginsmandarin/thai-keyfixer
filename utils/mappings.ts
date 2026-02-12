const engKeys = "1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:\"ZXCVBNM<>?";
const thaiKeys = "ๅ/-ภถุึคตจขชๆไำพะัีรนยบลฃฟหกดเ้่าสวงผปแอิืทมใฝ+๑๒๓๔ู฿๕๖๗๘๙๐\"ฎฑธํ๊ณฯญฐ,ฅฤฆฏโฌ็๋ษศซ.()ฉฮฺ์?ฒฬฦ";

/**
 * Converts a string from the source layout to the target layout.
 * Characters not found in the map are left unchanged.
 */
export const convertLayout = (text: string, toLanguage: 'TH' | 'EN'): string => {
  const from = toLanguage === 'TH' ? engKeys : thaiKeys;
  const to = toLanguage === 'TH' ? thaiKeys : engKeys;

  return text
    .split('')
    .map((char) => {
      const index = from.indexOf(char);
      return index !== -1 ? to[index] : char;
    })
    .join('');
};