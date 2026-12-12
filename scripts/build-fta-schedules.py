#!/usr/bin/env python3
"""Builds public/data/fta/*.json from the EU-India FTA tariff schedules.

Sources (European Commission, CIRCABC, negotiated text published after the
conclusion of negotiations on 27 January 2026; not signed, not in force):
  Appendix 2-A-1  Tariff schedule of the European Union
  Appendix 2-A-2  Tariff schedule of India

Run again when the final texts are published:
  python3 -m pip install pypdf
  python3 scripts/build-fta-schedules.py [--eu eu.pdf] [--india india.pdf]
Without the flags the PDFs are downloaded (curl is used, so proxies configured
for curl work). The script stops if a row cannot be parsed.
"""

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
from datetime import date

try:
    import pypdf
except ImportError:
    sys.exit('pypdf is required: python3 -m pip install pypdf')

CIRCABC = 'https://circabc.europa.eu/rest/download/'
EU_ID = '3831571b-6b61-4c42-a6e2-1b0a4832d651'
IN_ID = 'f9c6daae-92d3-4dc7-879b-3a42771c2889'
ANNEX_ID = '8d8b5028-64d0-4ff3-af74-b87990dd3afa'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'data', 'fta')


def pdf_lines(path):
    reader = pypdf.PdfReader(path)
    for page in reader.pages:
        yield '@@PAGE'
        for line in (page.extract_text() or '').split('\n'):
            yield line.strip()


def download(doc_id, folder):
    path = os.path.join(folder, f'{doc_id}.pdf')
    subprocess.run(['curl', '-sSfL', '-o', path, CIRCABC + doc_id], check=True)
    return path


def squash(s):
    return re.sub(r'\s+', ' ', s or '').strip()


# ---------------------------------------------------------------- EU schedule
EU_STAGE = (r'(A|B3|B5|B7|GSP-B3|GSP-B5|GSP-B7|X|TR GSP|TR EP|TR EA-HSC|TR EA|TR of 30 %|'
            r'TRQ-EU [A-Za-z0-9 &()\-,]+?)')
EU_END = re.compile(r'^(.*?)\s+' + EU_STAGE + r'\s*$')
NUM = r'\d+(?:\.\d+)?'
UNIT = (r'EUR(?:/ ?(?:[\d,]+ )?[a-z/%²]+'
        r'(?: (?:std qual|dry lactic matter|lactic matter|matter|eda|mas|drained|cchar\.))?)?')
TERM = rf'(?:{NUM}(?: {UNIT})?|EAR|EA|ADSZ|ADFM|AD S/Z|AD F/M|Entry Price System)'
EXPR = rf'{TERM}(?:(?: \+ ?| MIN | MAX ){TERM})*'
EU_BASE = re.compile(rf'^(.*?)\s*(?<!\S)({EXPR})$')
EU_CODE = re.compile(r'^(\d{4} \d{2} \d{2})(?: (.*))?$')
EU_HEAD = re.compile(r'^(\d{4}(?: \d{2})?)(?: ([-A-Z("\'].*))?$')
EU_SKIP = ('@@PAGE', 'CN code 2022', 'Appendix 2-A-1', 'TARIFF SCHEDULE')


def dashes(text):
    m = re.match(r'^(-+)\s*', text)
    return (len(m.group(1)), text[m.end():]) if m else (0, text)


def parse_eu(path):
    recs, cur, headings, stack, last = [], None, {}, [], None
    for line in pdf_lines(path):
        if not line or line.startswith(EU_SKIP):
            continue
        m = EU_CODE.match(line)
        # A wrapped description can list CN codes ("subheadings 8525 81 00, ...").
        if m and cur is not None and cur['text'].endswith(',') and not EU_END.match(cur['text']):
            m = None
        if m:
            cur = {'code': m.group(1).replace(' ', ''), 'text': (m.group(2) or '').strip(), 'stack': list(stack)}
            recs.append(cur)
            last = None
            continue
        if cur is not None and not EU_END.match(cur['text']):
            cur['text'] = (cur['text'] + ' ' + line).strip()
            continue
        if re.fullmatch(r'\d{2}|[IVX]+', line) or re.match(r'^[IVX]+\. [A-Z]|^([IVX]+ )?SECTION|^(\d{2} )?CHAPTER', line):
            cur = last = None
            continue
        h = EU_HEAD.match(line)
        if h:
            cur = None
            code, text = h.group(1).replace(' ', ''), (h.group(2) or '').strip()
            if len(code) == 4:
                stack, headings[code] = [], text
                last = ['heading', code]
            else:
                depth, text = dashes(text)
                stack = [e for e in stack if e[0] < depth] + [[depth, text]]
                last = stack[-1]
            continue
        if line.startswith('-'):
            cur = None
            depth, text = dashes(line)
            stack = [e for e in stack if e[0] < depth] + [[depth, text]]
            last = stack[-1]
            continue
        if cur is not None:
            cur['text'] += ' ' + line
        elif last is not None:
            if last[0] == 'heading':
                headings[last[1]] = (headings[last[1]] + ' ' + line).strip()
            else:
                last[1] = (last[1] + ' ' + line).strip()

    rows = []
    for r in recs:
        end = EU_END.match(r['text'])
        base = end and EU_BASE.match(end.group(1).strip())
        if not base:
            sys.exit(f'EU row not parsed: {r["code"]} {r["text"][:120]}')
        depth, own = dashes(base.group(1).strip())
        parents = [e[1] for e in r['stack'] if e[0] < depth] if depth else []
        rate = squash(base.group(2)).replace('EUR/ ', 'EUR/').replace('%sa cchar.', '%sacchar.')
        rate = rate.replace(' +ADSZ', ' + AD S/Z').replace(' +ADFM', ' + AD F/M')
        rows.append([r['code'], squash(own), ' › '.join(squash(p) for p in parents if p), rate, squash(end.group(2))])
    return rows, {k: squash(v) for k, v in headings.items()}


# ------------------------------------------------------------- India schedule
IN_STAGE = (r'(EIF|E5|E7|E10|TEP ?10 \(commencing from 6th [Yy]ear\)|AB ?10|AB ?7|TR of 20 ?%|TR of 50 ?%|'
            r'R\d+ to [\d.]+ ?%(?: \(commencing from 6th [Yy]ear\))?|TRQ ?[–-] ?[A-Za-z ]+?|Other than Wine|Wine|EL)')
IN_END = re.compile(r'^(.*?)\s+' + IN_STAGE + r'\s*$')
IN_CODE = re.compile(r'^(\d{8})(?:\s+(.*))?$')
IN_TAIL = re.compile(r'^(Meat|Apples|Kiwifruit|Pears|Peaches|Cars|Trucks|ICE Trucks|Wine|'
                     r'\(?commencing( from 6th( [Yy]ear\))?)?|from 6th( [Yy]ear\))?|[Yy]ear\))$')
IN_UNIT = r'(?:kg|u|U|(?:m2)+|m3|m|l|pa|mt|Tu|c ?/ ?k|1,000 kWh|k)'
DUTY = r'(?:\d|Rs|Re)'
IN_ROW = re.compile(rf'^(?P<d>.*?)\s+(?P<u>{IN_UNIT})\s+(?P<bcd>{DUTY}.*?)\s+(?P<aidc>{NUM})\s+(?P<hc>{NUM})\s+'
                    rf'(?P<sws>{NUM} ?%?|10 % of applicable MFN rate|10 paise per tonne|4/ \(.*?\))\s+(?P<b>{DUTY}.*)$')
IN_ROW3 = re.compile(rf'^(?P<d>.*?)\s+(?P<u>{IN_UNIT})\s+(?P<bcd>{NUM})\s+(?P<sws>{NUM})\s+(?P<b>{NUM})$')
# A few rows carry a stray "N %" cell after the unit, which pushes the description tail and the
# numbers one column to the right (e.g. 27075000, 44032610). The stray cell is dropped.
IN_SHIFT = re.compile(rf'^(?P<d>.*?)\s+(?P<u>{IN_UNIT})\s+{NUM} %[;\s-]*(?P<extra>.*?)\s*(?:{IN_UNIT})?\s+'
                      rf'(?P<bcd>{NUM})\s+(?P<aidc>{NUM})\s+(?P<hc>{NUM})\s+(?P<sws>{NUM})\s+(?P<b>{NUM})$')


def tidy(s):
    return re.sub(r'([a-z])- ([a-z])', r'\1-\2', squash(s))


def parse_india(path):
    recs, cur, ctx, scope, header = [], None, '', None, False
    for line in pdf_lines(path):
        if line == '@@PAGE':
            header = True
            continue
        if header:  # the repeated column header ends with "Category"
            header = line != 'Category'
            continue
        if not line or line.startswith(('Appendix 2-A-2', 'TARIFF SCHEDULE OF INDIA')):
            continue
        m = IN_CODE.match(line)
        # A wrapped description can cite another tariff item ("other than those of tariff item 43031010").
        if m and cur is not None and not IN_END.match(cur['text']) and re.search(r'(,|\bitems?|\bheadings?|\band|\bor)$', cur['text']):
            m = None
        if m:
            code = m.group(1)
            # A group label ("Other automatic data processing machines:") applies within one subheading.
            if ctx and scope is None:
                scope = code[:6]
            if scope and code[:6] != scope:
                ctx, scope = '', None
            cur = {'code': code, 'text': (m.group(2) or '').strip(), 'ctx': ctx}
            recs.append(cur)
            continue
        if cur is not None and (not IN_END.match(cur['text']) or IN_TAIL.match(line)):
            cur['text'] += ' ' + line
            continue
        if cur is not None:
            ctx, scope, cur = line, None, None
        else:
            ctx = (ctx + ' ' + line).strip()

    rows = []
    for r in recs:
        end = IN_END.match(r['text'])
        row = end and (IN_SHIFT.match(end.group(1)) or IN_ROW.match(end.group(1)) or IN_ROW3.match(end.group(1)))
        if not row:
            sys.exit(f'India row not parsed: {r["code"]} {r["text"][:120]}')
        g = row.groupdict()
        if g.get('extra'):
            g['d'] += ' ' + g['extra']
        stage = squash(end.group(2)).replace('TRQ -', 'TRQ –').replace('6th year', '6th Year')
        stage = stage.replace('TEP10', 'TEP 10').replace('AB10', 'AB 10').replace('AB7', 'AB 7')
        rows.append([r['code'], tidy(g['d']), tidy(r['ctx']).rstrip(':'), re.sub(r'(m2)+', 'm2', g['u'].replace(' ', '')),
                     tidy(g['bcd']), g.get('aidc') or '0', g.get('hc') or '0', tidy(g['sws']), tidy(g['b']), stage])
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--eu')
    ap.add_argument('--india')
    args = ap.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        eu_pdf = args.eu or download(EU_ID, tmp)
        in_pdf = args.india or download(IN_ID, tmp)
        eu_rows, headings = parse_eu(eu_pdf)
        in_rows = parse_india(in_pdf)

    os.makedirs(OUT, exist_ok=True)
    meta = {
        'status': 'Negotiated text, published by the European Commission after negotiations concluded on 27 January 2026. '
                  'Not signed and not in force; the final legal text may differ.',
        'annex': CIRCABC + ANNEX_ID,
        'built': date.today().isoformat(),
    }
    eu = {'meta': {**meta, 'title': 'Appendix 2-A-1: Tariff schedule of the European Union', 'source': CIRCABC + EU_ID,
                   'columns': ['code', 'description', 'parents', 'base', 'staging']},
          'rows': eu_rows}
    india = {'meta': {**meta, 'title': 'Appendix 2-A-2: Tariff schedule of India', 'source': CIRCABC + IN_ID,
                      'columns': ['code', 'description', 'group', 'unit', 'bcd', 'aidc', 'healthCess', 'sws', 'base', 'staging']},
             'rows': in_rows}
    # HS 4-digit heading texts, taken from the EU schedule; HS headings are the same in both schedules.
    for name, data in (('eu-schedule.json', eu), ('india-schedule.json', india), ('hs-headings.json', headings)):
        with open(os.path.join(OUT, name), 'w') as f:
            json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    print(f'EU {len(eu_rows)} lines, {len(headings)} headings; India {len(in_rows)} lines -> {os.path.normpath(OUT)}')


if __name__ == '__main__':
    main()
