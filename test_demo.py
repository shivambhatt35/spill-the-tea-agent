from fastapi.testclient import TestClient
from app import app
from engine import bounded,extract_file
c=TestClient(app)
t="AgentNet lets enterprise agents create private teams. Members can share status updates and discover task overlap. The prototype uses FastAPI and Fetch.ai source code."
r=c.post("/episode",data={"text":t,"title":"AgentNet","tone":"dramatic","length":"3"}); assert r.status_code==200,r.text
assert r.json()["mode"]=="extractive preview"
assert "AgentNet" in r.json()["script"]
r=c.post("/episode",files={"file":("sample.txt",t.encode(),"text/plain")}); assert r.status_code==200,r.text
assert c.post("/episode",data={"text":"a"}).status_code==400
assert c.post("/episode",data={"url":"http://localhost:8000"}).status_code==400
assert c.post("/episode",data={"text":t,"length":"99"}).status_code==400
assert bounded("X"*100000)[1]
assert c.get("/").status_code==200
print("PASS: source text, file upload, fallback narrative, input validation, URL allowlist, long-source sampling, frontend.")
