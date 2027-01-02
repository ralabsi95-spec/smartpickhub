import subprocess,json,csv,io,re,unicodedata,collections,argparse
from pathlib import Path
arg=argparse.ArgumentParser()
arg.add_argument('--ref',required=True)
arg.add_argument('--unmapped-output',type=Path)
a=arg.parse_args()
if not re.fullmatch('[0-9a-fA-F]{40}',a.ref):raise SystemExit('Exact commit SHA required')
def git(*args):return subprocess.check_output(['git','-C',str(Path(__file__).resolve().parents[1]),*args])
def show(p):return git('show',a.ref+':'+p).decode('utf-8-sig')
def norm(x):return ' '.join(re.sub(r'[^a-z0-9]+',' ',unicodedata.normalize('NFKC',x).lower().replace('’',"'").replace('&',' and ')).split())
p=json.loads(show('src/data/products.json')); live={g['slug'] for g in p['guides'] if g['publicationStatus']=='published' and g['editorialStatus']=='Approved for publication'}
files=git('ls-tree','-r','--name-only',a.ref,'docs/operations').decode().splitlines()
accepted=collections.defaultdict(set); src=collections.defaultdict(list);usages=collections.Counter()
for f in files:
 if not re.search(r'/(keyword-expansion-|reserve-|primary-).*\.csv$',f):continue
 for r in csv.DictReader(io.StringIO(show(f))):
  state=(r.get('disposition') or r.get('qualification_status') or r.get('status') or '').lower()
  if state not in ('accepted','qualified'):continue
  key=norm(r.get('phrase') or r.get('normalized_phrase') or '')
  if not key:continue
  route=(r.get('route') or r.get('proposed_route') or '').strip()
  for segment in (route+';'+(r.get('slug') or '')).split(';'):
   actual=segment.strip().removeprefix('proposed:').removeprefix('existing:').strip('/').removeprefix('guides/')
   accepted[key].add(actual)
  src[key].append({'ledger':f,'phrase':r.get('phrase'),'market':r.get('market') or r.get('source_market'),'route_label':route,'status':state,'usage_label':r.get('usage'),'source_id':r.get('source_id')})
  usages[r.get('usage','missing')]+=1
mapped={k for k,rs in accepted.items() if rs&live};missing=set(accepted)-mapped
data={'snapshot':a.ref,'approved_guides':len(live),'independent_accepted_keys':len(accepted),'accepted_keys_with_at_least_one_approved_route':len(mapped),'accepted_keys_without_approved_route':len(missing),'keys_linked_to_multiple_approved_routes':sum(len(rs&live)>1 for rs in accepted.values()),'note':'Route association from accepted ledger, not proof of literal phrase presence, indexing, impressions, traffic or demand; usage labels can be historical.'}
manifest='docs/operations/legacy-accepted-substantive-evidence-329.json'
if manifest in files:
 checked=json.loads(show(manifest))
 seen=set()
 evidence_counts=collections.Counter()
 for r in checked['rows']:
  key=r['normalized_phrase']
  if key in seen or key not in accepted:raise ValueError('Unrecognized or repeated audited key: '+key)
  seen.add(key)
  status=r['substantive_status']
  if status=='covered' and not (set(r['confirmed_routes'])&live):
   evidence_counts['previously_covered_route_not_currently_approved']+=1
  else:evidence_counts[status]+=1
 data['legacy_substantive_evidence_review']={'snapshot':checked['baseline'],'reviewed_existing_keys':len(seen),'counts':dict(evidence_counts),'note':'Separate subset review. No added accepted keys and no indexing, exact phrase occurrence, demand or conversion claim.'}
print(json.dumps(data,indent=2))
if a.unmapped_output:a.unmapped_output.write_text(json.dumps([{'normalized_phrase':k,'rows':src[k]} for k in sorted(missing)],ensure_ascii=False,indent=2)+'\n')
