#!/usr/bin/env python3
"""Compare paired, manually captured Google organic top-10 result sets.

This script does not fetch search results. It only analyses a completed capture
ledger. Rows must be marked CAPTURED_VALID after the capture SOP is satisfied.
"""
from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from collections import defaultdict
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

TRACKING_KEYS = {"gclid", "fbclid", "msclkid"}
TRACKING_PREFIXES = ("utm_",)
PAGE_TYPES = {
    "EDITORIAL_GUIDE",
    "CATEGORY_LISTING",
    "PRODUCT_DETAIL",
    "MANUFACTURER_SUPPORT",
    "FORUM_COMMUNITY",
    "RETAILER_LISTING",
    "OTHER",
}


def normalize_url(raw: str) -> str:
    """Normalize tracking noise without collapsing meaningful URL paths."""
    raw = (raw or "").strip()
    if not raw:
        return ""
    parts = urlsplit(raw)
    scheme = (parts.scheme or "https").lower()
    host = (parts.hostname or "").lower()
    if not host:
        return ""
    port = parts.port
    if port and not ((scheme == "https" and port == 443) or (scheme == "http" and port == 80)):
        host = f"{host}:{port}"
    path = parts.path or "/"
    if path != "/":
        path = path.rstrip("/")
    kept = []
    for key, value in parse_qsl(parts.query, keep_blank_values=True):
        low = key.lower()
        if low in TRACKING_KEYS or any(low.startswith(prefix) for prefix in TRACKING_PREFIXES):
            continue
        kept.append((key, value))
    query = urlencode(kept, doseq=True)
    return urlunsplit((scheme, host, path, query, ""))


def read_ranked_results(row: dict) -> tuple[dict[str, str], dict[str, str]]:
    urls: dict[str, str] = {}
    page_types: dict[str, str] = {}
    for rank in range(1, 11):
        normalized = normalize_url(row.get(f"organic_url_{rank}", ""))
        if not normalized:
            continue
        urls[normalized] = row.get(f"organic_url_{rank}", "").strip()
        page_type = (row.get(f"page_type_{rank}", "") or "").strip().upper()
        page_types[normalized] = page_type if page_type in PAGE_TYPES else ""
    return urls, page_types


def classify(shared_count: int, page_agreement: float | None) -> str:
    # Operational triage only; not a universal SEO threshold or auto-approval.
    if shared_count >= 6 and page_agreement is not None and page_agreement >= 0.70:
        return "STRONG_SAME_SERP_SIGNAL_REVIEW"
    if shared_count <= 2:
        return "STRONG_DIFFERENT_SERP_SIGNAL_REVIEW"
    return "HUMAN_REVIEW"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input",
        default="research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv",
    )
    parser.add_argument(
        "--output",
        default="research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_RESULTS_2026-12-06.csv",
    )
    args = parser.parse_args()

    groups: dict[str, dict[str, dict]] = defaultdict(dict)
    with open(args.input, newline="", encoding="utf-8-sig") as handle:
        for row in csv.DictReader(handle):
            groups[row["group_id"]][row["query_variant"]] = row

    columns = [
        "group_id", "market", "query_a", "query_b", "capture_status",
        "shared_url_count", "overlap_at_10", "jaccard",
        "page_type_agreement", "shared_urls", "triage_signal", "notes",
    ]
    output_rows = []
    for group_id in sorted(groups, key=lambda value: int(value)):
        pair = groups[group_id]
        a, b = pair.get("A"), pair.get("B")
        if not a or not b:
            output_rows.append({
                "group_id": group_id,
                "capture_status": "MISSING_QUERY_VARIANT",
                "notes": "Both A and B query rows are required.",
            })
            continue
        try:
            time_a = datetime.fromisoformat(a.get("capture_date_utc", "").replace("Z", "+00:00"))
            time_b = datetime.fromisoformat(b.get("capture_date_utc", "").replace("Z", "+00:00"))
            if time_a.tzinfo is None:
                time_a = time_a.replace(tzinfo=timezone.utc)
            if time_b.tzinfo is None:
                time_b = time_b.replace(tzinfo=timezone.utc)
            paired_capture_within_30m = abs((time_a - time_b).total_seconds()) <= 1800
        except (TypeError, ValueError):
            paired_capture_within_30m = False
        valid = (
            a.get("capture_status") == "CAPTURED_VALID"
            and b.get("capture_status") == "CAPTURED_VALID"
            and a.get("observed_location_match") == "YES"
            and b.get("observed_location_match") == "YES"
            and bool(a.get("observed_google_location", "").strip())
            and bool(b.get("observed_google_location", "").strip())
            and a.get("signed_out_incognito") == "YES"
            and b.get("signed_out_incognito") == "YES"
            and a.get("target_proxy_country") == b.get("target_proxy_country")
            and a.get("device") == b.get("device")
            and a.get("market") == b.get("market")
            and paired_capture_within_30m
        )
        base = {
            "group_id": group_id,
            "market": a.get("market", ""),
            "query_a": a.get("exact_query", ""),
            "query_b": b.get("exact_query", ""),
        }
        if not valid:
            output_rows.append({
                **base,
                "capture_status": "INCOMPLETE_OR_INVALID",
                "notes": "Both rows must be CAPTURED_VALID, observed location must match, and proxy/device settings must match.",
            })
            continue

        urls_a, types_a = read_ranked_results(a)
        urls_b, types_b = read_ranked_results(b)
        if len(urls_a) != 10 or len(urls_b) != 10:
            output_rows.append({
                **base,
                "capture_status": "INCOMPLETE_TOP10",
                "notes": "Each query must contain ten distinct organic URLs before overlap is calculated.",
            })
            continue
        set_a, set_b = set(urls_a), set(urls_b)
        shared = set_a & set_b
        union = set_a | set_b
        shared_count = len(shared)
        agreement_values = [
            1.0 if types_a[url] == types_b[url] else 0.0
            for url in shared
            if types_a.get(url) and types_b.get(url)
        ]
        agreement = (
            sum(agreement_values) / len(agreement_values)
            if agreement_values else None
        )
        output_rows.append({
            **base,
            "capture_status": "CAPTURED_VALID",
            "shared_url_count": shared_count,
            "overlap_at_10": f"{shared_count / 10:.3f}",
            "jaccard": f"{shared_count / len(union):.3f}" if union else "0.000",
            "page_type_agreement": f"{agreement:.3f}" if agreement is not None else "",
            "shared_urls": " | ".join(sorted(shared)),
            "triage_signal": classify(shared_count, agreement),
            "notes": "Signal only; manual intent review and owner approval remain required.",
        })

    with open(args.output, "w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=columns, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(output_rows)

    print(f"Wrote {len(output_rows)} pair rows to {args.output}")


if __name__ == "__main__":
    main()
