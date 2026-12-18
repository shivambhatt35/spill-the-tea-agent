# Hosted storyteller
`worker.mjs` is the exact self-contained Worker ESM for the single-narrator hosted version. `page.html` and `service.js` are its editable source. To regenerate the module:
```bash
python - <<'PY'
import json
from pathlib import Path
Path('worker.mjs').write_text('const PAGE = '+json.dumps(Path('page.html').read_text(),ensure_ascii=False)+';\n'+Path('service.js').read_text())
PY
```
Run with Wrangler, or deploy the Worker through a compatible hosting provider. No API key is required for source-based narration. Use the root Python prototype for optional ASI:One-generated storytelling.
