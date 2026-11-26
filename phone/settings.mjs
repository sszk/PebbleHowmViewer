const TEXT_SIZE_KEY = 'howm.textSize';
const DEFAULT_TEXT_SIZE = 1;

export function validTextSize(size) {
  return Number.isInteger(size) && size >= 0 && size <= 2;
}

export function readTextSize() {
  const stored = localStorage.getItem(TEXT_SIZE_KEY);
  const size = stored === null ? DEFAULT_TEXT_SIZE : Number(stored);
  return validTextSize(size) ? size : DEFAULT_TEXT_SIZE;
}

export function writeTextSize(size) {
  if (!validTextSize(size)) return false;
  localStorage.setItem(TEXT_SIZE_KEY, String(size));
  return true;
}
