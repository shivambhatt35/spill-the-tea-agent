"""Fetch.ai Agent Chat Protocol entrypoint. Send pasted source text or a supported public link."""
import asyncio,os,re
from datetime import datetime,timezone
from uuid import uuid4
from uagents import Agent, Context, Protocol
from uagents_core.contrib.protocols.chat import ChatMessage, ChatAcknowledgement, TextContent, EndSessionContent, chat_protocol_spec
from engine import get_url,narrate
args={"name":"spill-the-tea","seed":os.environ["AGENT_SEED"],"port":int(os.getenv("AGENT_PORT","8001"))}
if os.getenv("AGENT_ENDPOINT"):args["endpoint"]=[os.environ["AGENT_ENDPOINT"]]
agent=Agent(**args)
protocol=Protocol(spec=chat_protocol_spec)
def reply(text):
    return ChatMessage(timestamp=datetime.now(timezone.utc),msg_id=uuid4(),content=[TextContent(type="text",text=text),EndSessionContent(type="end-session")])
def run(prompt):
    raw=prompt.strip()
    if raw.startswith("https://") or re.fullmatch(r"agent1[a-z0-9]{25,100}",raw):
        title,source,raw=get_url(raw)
    else: title,source="Your story","Submitted text"
    ep=narrate(title,source,raw,"dramatic","3",cloud=bool(os.getenv("ASI_ONE_API_KEY")))
    return f'{ep["title"]}\nMode: {ep["mode"]}\nSource: {ep["source"]}\n\n{ep["script"]}'
@protocol.on_message(ChatMessage)
async def handle(ctx:Context,sender:str,msg:ChatMessage):
    await ctx.send(sender,ChatAcknowledgement(timestamp=datetime.now(timezone.utc),acknowledged_msg_id=msg.msg_id))
    if any(isinstance(x,EndSessionContent) for x in msg.content): return
    prompt="\n".join(x.text for x in msg.content if isinstance(x,TextContent))
    if not prompt.strip(): return
    try: out=await asyncio.to_thread(run,prompt)
    except Exception: out="I couldn't read that source. Send a public GitHub, arXiv or Agentverse link, or paste your text."
    await ctx.send(sender,reply(out))
@protocol.on_message(ChatAcknowledgement)
async def ack(ctx:Context,sender:str,msg:ChatAcknowledgement): pass
agent.include(protocol,publish_manifest=True)
if __name__=="__main__":
    print(agent.address,flush=True);agent.run()
