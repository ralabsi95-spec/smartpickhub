#!/usr/bin/env python3
"""Lossless JSON formatting: one product record per line for exact diffs.
Default read-only check; --write explicitly applies deterministic formatting.
"""
import argparse
import json
from pathlib import Path

def format_catalogue(x,d=0,key=None):
 # Preserve all parsed values and order. One compact JSON object per product
 # bounds connector request size and keeps a distinct git-diff line per record.
 if isinstance(x,dict):
  if not x:return '{}'
  return '{\n'+',\n'.join(' '*(d+1)+json.dumps(k,ensure_ascii=False)+': '+format_catalogue(v,d+1,k) for k,v in x.items())+'\n'+' '*d+'}'
 if isinstance(x,list):
  if not x:return '[]'
  if key=='products':return '[\n'+',\n'.join(' '*(d+1)+json.dumps(v,ensure_ascii=False,separators=(',',':')) for v in x)+'\n'+' '*d+']'
  if key in ('pros','cons','points','buyingChecklist'):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
  return '[\n'+',\n'.join(' '*(d+1)+format_catalogue(v,d+1) for v in x)+'\n'+' '*d+']'
 return json.dumps(x,ensure_ascii=False)
if __name__ == '__main__':
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument('--write',action='store_true')
 parser.add_argument('--path',type=Path,default=Path(__file__).resolve().parent.parent/'src/data/products.json')
 args=parser.parse_args()
 original=args.path.read_text(encoding='utf-8')
 parsed=json.loads(original)
 formatted=format_catalogue(parsed)+'\n'
 assert json.loads(formatted)==parsed
 assert format_catalogue(json.loads(formatted))+'\n'==formatted
 print(f'Original {len(original.encode()):,} bytes; formatted {len(formatted.encode()):,} bytes; parsed content identical.')
 if args.write:
  args.path.write_text(formatted,encoding='utf-8')
 elif original!=formatted:
  print('Formatting differs; no changes made.')
