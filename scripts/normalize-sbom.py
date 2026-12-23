"""Normalize the npm source-build SBOM for deterministic signed publication."""
import hashlib
import json
import re
import sys
import uuid

lock_digest = sys.argv[1]
if not re.fullmatch(r"[0-9a-f]{64}", lock_digest):
    raise SystemExit("Expected a SHA-256 package-lock digest")
bom = json.load(sys.stdin)
if bom.get("bomFormat") != "CycloneDX" or not bom.get("specVersion") or not bom.get("components"):
    raise SystemExit("Expected a nonempty CycloneDX source build inventory")
bom.pop("serialNumber", None)
metadata = bom["metadata"]
metadata.pop("timestamp", None)
properties = [p for p in metadata.get("properties", []) if p.get("name") not in {"fpe:scope", "fpe:package-lock-sha256"}]
metadata["properties"] = properties + [
    {"name": "fpe:scope", "value": "source build dependency lock; not bundled plugin or runtime inventory"},
    {"name": "fpe:package-lock-sha256", "value": lock_digest},
]
canonical = json.dumps(bom, sort_keys=True, separators=(",", ":")).encode()
identity = "https://github.com/ogfrench/fpe-design-system/source-build-sbom/" + hashlib.sha256(canonical).hexdigest()
bom["serialNumber"] = uuid.uuid5(uuid.NAMESPACE_URL, identity).urn
print(json.dumps(bom, sort_keys=True, indent=2))
