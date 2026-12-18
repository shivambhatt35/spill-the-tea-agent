import os
from pathlib import Path
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import FileResponse
from engine import narrate, extract_file, get_url, MAX_BYTES
app=FastAPI(title="Spill the Tea")
@app.get("/")
def home(): return FileResponse(Path(__file__).with_name("index.html"))
@app.get("/health")
def health(): return {"ok":True,"cloud_configured":bool(os.getenv("ASI_ONE_API_KEY"))}
import asyncio
@app.post("/episode")
async def episode(text:str=Form(""),url:str=Form(""),title:str=Form(""),tone:str=Form("dramatic"),length:str=Form("3"),cloud:bool=Form(False),file:UploadFile|None=File(None)):
    try:
        if tone not in ("dramatic","witty","detective"): raise ValueError("Invalid tone")
        if length not in ("1","3","5"): raise ValueError("Invalid duration")
        if file and file.filename:
            data=await file.read(MAX_BYTES+1); source="Uploaded: "+Path(file.filename).name
            title=title or Path(file.filename).stem
            text=await asyncio.to_thread(extract_file,file.filename,data)
        elif url.strip(): title,source,text=await asyncio.to_thread(get_url,url)
        else: source="Provided text"; title=title.strip() or "The story behind the source"
        return await asyncio.to_thread(narrate,title,source,text,tone,length,cloud)
    except ValueError as e: raise HTTPException(400,str(e))
    except Exception as e: raise HTTPException(502,"Could not retrieve or narrate this source. Check that it is public and API configuration is valid.") from e
