"""Check that the DOI each brief carries is registered (doi.org handle API) and record it in dois.json.

    python3 tools/case-gen/sop/verify_dois.py            # every brief with a DOI not yet checked
    python3 tools/case-gen/sop/verify_dois.py --recheck  # every brief again

A DOI is cited (provenance.doi, the first reference) only once this found it registered: the generator reads
dois.json and leaves an unregistered or unchecked DOI out (CASE_AUTHORING: a DOI only after verification).
Only the DOI string printed in the source PDF is sent; nothing about the user or the case.
"""
from __future__ import annotations

import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
BRIEFS = HERE / "briefs"
DOIS = HERE / "dois.json"


def registered(doi: str) -> bool | None:
    url = "https://doi.org/api/handles/" + urllib.parse.quote(doi, safe="/.")
    req = urllib.request.Request(url, headers={"User-Agent": "case-gen-doi-check/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.load(r).get("responseCode") == 1
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return False
            time.sleep(2 ** attempt)
        except (urllib.error.URLError, TimeoutError):
            time.sleep(2 ** attempt)
    return None


def main(argv):
    recheck = "--recheck" in argv
    known = json.loads(DOIS.read_text(encoding="utf-8")) if DOIS.exists() else {}
    for p in sorted(BRIEFS.glob("*.json")):
        b = json.loads(p.read_text(encoding="utf-8"))
        doi = (b["source"].get("doi") or "").strip()
        key = f"{b['num']:03d}"
        if not doi:
            known.pop(key, None)
            continue
        if not recheck and known.get(key, {}).get("doi") == doi and known[key].get("registered") is not None:
            continue
        ok = registered(doi)
        known[key] = {"doi": doi, "registered": ok}
        print(f"{key} {doi}: {'registered' if ok else 'NOT registered' if ok is False else 'unreachable'}")
    DOIS.write_text(json.dumps(dict(sorted(known.items())), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1:])
