import { readFileSync, readdirSync, writeFileSync } from 'fs';
const [f] = readdirSync('/input');
const s = readFileSync('/input/' + f, 'utf8');
writeFileSync('/output/'+f.slice(0,-2)+'out', s.replace(/([^\n])([^\n])/gu, '$2$1'));
