export function delimited(text: string, separator: string): string[][] {
  if (separator.length !== 1 || /[\r\n"]/.test(separator)) throw Error('Invalid delimiter');
  const rows: string[][] = []; let row: string[] = [], field = '', quoted = false, closed = false;
  text = text.replace(/^\uFEFF/, '');
  const push = () => { row.push(field); field = ''; closed = false; };
  const end = () => { push(); if (row.some(v => v !== '')) rows.push(row); row = []; };
  for (let i=0;i<text.length;i++) {
    const c=text[i];
    if (quoted) { if(c==='"') { if(text[i+1]==='"'){field+='"';i++;} else {quoted=false;closed=true;} } else field+=c; continue; }
    if(c===separator){push();continue;}
    if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;end();continue;}
    if(closed) throw Error('Unexpected text after quoted field');
    if(c==='"'){if(field)throw Error('Unexpected quote in field');quoted=true;}else field+=c;
  }
  if(quoted)throw Error('Unclosed quoted field');
  if(row.length||field||closed)end();
  return rows;
}
