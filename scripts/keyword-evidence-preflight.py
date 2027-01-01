#!/usr/bin/env python3
"""Objective evidence-format gate for newly accepted or edited keyword expansion and primary rows.
Not a content-quality score; the URL still needs independent semantic verification."""
import argparse
import csv
import io
import pathlib
import re
import subprocess
import urllib.parse
import unittest
import sys

def parse(text):
    return list(csv.DictReader(io.StringIO(text.lstrip('\ufeff')))) if text.strip() else []

def key(row):
    return (row.get('normalized_phrase') or row.get('phrase') or '', row.get('market',''))

def state(row):
    return (row.get('qualification_status') or row.get('disposition') or row.get('status') or '').lower()

def evidence(row):
    return (row.get('source_evidence') or row.get('source_url') or row.get('evidence') or '').strip()

def valid_evidence(value):
    # Research may list multiple URLs with annotations, but at least the first cited
    # evidence must be an parseable HTTPS location, not prose or a Python array.
    if not value.startswith('https://'): return False
    first = re.split(r'\s|[;]', value, maxsplit=1)[0]
    parsed = urllib.parse.urlsplit(first)
    return parsed.scheme == 'https' and bool(parsed.hostname) and not parsed.username and not parsed.password

def check_rows(old, new):
    previous = {key(r):r for r in old}; issues=[]
    for row in new:
        if state(row) not in ('accepted','qualified'): continue
        prior=previous.get(key(row))
        if prior and state(prior)==state(row) and evidence(prior)==evidence(row): continue
        if not valid_evidence(evidence(row)):
            issues.append(f"{key(row)} missing exact HTTPS evidence URL")
        if re.search(r'\b(US|UK) \1$',row.get('phrase',''),re.I):
            issues.append(f"{key(row)} duplicate regional suffix")
    return issues

class Checks(unittest.TestCase):
    def test_new_array_invalid(self):
        self.assertEqual(len(check_rows([], [{'phrase':'example US','market':'US','qualification_status':'accepted','source_evidence':"['a caveat']"}])),1)
    def test_unchanged_legacy(self):
        row={'phrase':'old US','market':'US','qualification_status':'accepted','source_evidence':'legacy prose'}
        self.assertEqual(check_rows([row],[row]),[])
    def test_valid_url_and_held(self):
        self.assertEqual(check_rows([], [{'phrase':'example US','market':'US','qualification_status':'accepted','source_evidence':'https://example.com/model?id=1'},{'phrase':'held','market':'UK','qualification_status':'held','source_evidence':'pending'}]),[])
    def test_primary_changed_status_with_exact_evidence(self):
        prior={'phrase':'specific model UK','market':'UK','status':'held','evidence':'old note'}
        self.assertEqual(check_rows([prior],[{**prior,'status':'qualified','evidence':'https://example.com/exact-model'}]),[])
        self.assertEqual(len(check_rows([prior],[{**prior,'status':'qualified'}])),1)
    def test_changed_acceptance_and_suffix(self):
        row={'phrase':'item UK UK','market':'UK','qualification_status':'held','source_evidence':'none'}
        self.assertEqual(len(check_rows([row],[{**row,'qualification_status':'accepted'}])),2)

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--base-ref');ap.add_argument('--self-test',action='store_true');args=ap.parse_args()
    if args.self_test:
        unittest.main(argv=[sys.argv[0]])
        return
    if not re.fullmatch(r'[a-f0-9]{40}',args.base_ref or ''): raise SystemExit('Exact --base-ref required.')
    def git(*argv):
        return subprocess.check_output(['git',*argv],text=True)
    names=git('diff','--name-only',args.base_ref,'HEAD','--','docs/operations').splitlines()
    issues=[];files=0
    for f in names:
        if not re.fullmatch(r'docs/operations/(?:keyword-expansion|primary)-[a-zA-Z0-9-]+\.csv',f) or not pathlib.Path(f).is_file():continue
        prior=subprocess.run(['git','show',args.base_ref+':'+f],text=True,capture_output=True)
        before=parse(prior.stdout) if prior.returncode==0 else []
        after=parse(pathlib.Path(f).read_text(encoding='utf-8-sig'))
        issues.extend(f'{f}: {i}' for i in check_rows(before,after));files+=1
    for issue in issues:print('Keyword evidence defect: '+issue,file=sys.stderr)
    print(f'Keyword evidence delta: {files} changed files; {len(issues)} defects. Independent source and intent validation still required.')
    if issues:sys.exit(1)

if __name__=='__main__':main()
