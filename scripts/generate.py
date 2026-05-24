#!/usr/bin/env python3
"""MASAFY news/feed generator. Cron-driven."""
import os, sys, json, base64, random, datetime, urllib.request, urllib.error
from io import BytesIO
from PIL import Image

KEY = open("/etc/moon-masafy/openai_key").read().strip()
ROOT = "/var/www/moon-masafy"
RES_JSON = os.path.join(ROOT, "data", "residents.json")
NEWS_JSON = os.path.join(ROOT, "data", "news.json")
FEED_JSON = os.path.join(ROOT, "data", "feed.json")
NEWS_IMG_DIR = os.path.join(ROOT, "assets", "news")
FEED_IMG_DIR = os.path.join(ROOT, "assets", "feed")
TEXT_MODEL = "gpt-4o-mini"
IMG_MODEL = "gpt-image-1"
FEED_IMAGE_PROB = 0.20
MAX_NEWS = 200
MAX_FEED = 400
WWW_UID, WWW_GID = 33, 33

CITY_CONTEXT = (
    "MASAFY is a small fictional self-governing city on the Moon, in Mare Humorum. "
    "Founded April 1, 2021, on a real lunar deed held by Masato Suzuki. "
    "Population 30: 24 adults from 16 countries and 6 children (2 of them moon-born). "
    "Districts: Habitat Dome A, Habitat Dome B, Agri-Ring, Helion Power Field, Port Humorum, Central Plaza Hope. "
    "Charter: those born here belong to no Earth nation; no Earth law is imported; nothing is wasted. "
    "Tone: calm, slice-of-life, sometimes wonder, sometimes practical. Never bombastic."
)


def call_chat(messages, json_mode=True):
    body = {"model": TEXT_MODEL, "messages": messages, "temperature": 0.9}
    if json_mode:
        body["response_format"] = {"type": "json_object"}
    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        data = json.load(r)
    content = data["choices"][0]["message"]["content"]
    return json.loads(content) if json_mode else content


def gen_image(prompt, out_path, size="1024x1024", quality="medium"):
    body = json.dumps({"model": IMG_MODEL, "prompt": prompt, "size": size,
                       "quality": quality, "n": 1}).encode()
    req = urllib.request.Request(
        "https://api.openai.com/v1/images/generations", data=body,
        headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=300) as r:
        data = json.load(r)
    raw = base64.b64decode(data["data"][0]["b64_json"])
    im = Image.open(BytesIO(raw)).convert("RGB")
    if im.width > 1400:
        im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
    im.save(out_path, "WEBP", quality=82, method=6)
    return os.path.getsize(out_path)


def load_json(path, default):
    try:
        with open(path) as f:
            return json.load(f)
    except Exception:
        return default


def save_json(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)
    try:
        os.chown(path, WWW_UID, WWW_GID)
    except Exception:
        pass


def chown_safe(path):
    try:
        os.chown(path, WWW_UID, WWW_GID)
    except Exception:
        pass


def gen_news(date_str=None):
    today = date_str or datetime.date.today().isoformat()
    news = load_json(NEWS_JSON, {"articles": []})
    if any(a.get("date") == today for a in news.get("articles", [])):
        print(f"news exists for {today}, skipping")
        return
    msg = [
        {"role": "system", "content": "You are the editor of MASAFY's daily news. " + CITY_CONTEXT +
         " Write today's article in both Japanese and English."},
        {"role": "user", "content":
         f"Today's date is {today}. Write today's MASAFY news article in BOTH Japanese (ja) and English (en). "
         "Cover one specific small event: a new harvest, a maintenance milestone, a child's question, a visitor, "
         "an unusual sight, a charter discussion, a citizen project. 3-4 short paragraphs each language. "
         "Avoid grand announcements. Return strict JSON with: title_ja, title_en, body_ja, body_en, "
         "category_ja (short, e.g. '都市'/'文化'/'インフラ'), category_en, image_prompt "
         "(1-2 sentences describing a cinematic photograph for the article, no people text, no logos)."}
    ]
    art = call_chat(msg, json_mode=True)
    aid = today + "-" + ''.join(random.choices('abcdefghijkmnpqrstuvwxyz23456789', k=5))
    os.makedirs(NEWS_IMG_DIR, exist_ok=True)
    img_rel = f"news/{aid}.webp"
    img_abs = os.path.join(ROOT, "assets", img_rel)
    img_prompt = art.get("image_prompt", "A scene from a lunar city") + " Cinematic, calm, soft light. No text, no logos."
    try:
        gen_image(img_prompt, img_abs, "1536x1024", "medium")
        chown_safe(img_abs)
        art["image"] = img_rel
    except Exception as e:
        print("news image failed:", e)
        art["image"] = None
    art["id"] = aid
    art["date"] = today
    art.pop("image_prompt", None)
    news["articles"].append(art)
    news["articles"] = news["articles"][-MAX_NEWS:]
    save_json(NEWS_JSON, news)
    print("news added:", aid, "-", art.get("title_en", "")[:60])


def gen_feed():
    feed = load_json(FEED_JSON, {"posts": []})
    res = load_json(RES_JSON, {"residents": []})
    pool = res.get("residents", [])
    if not pool:
        print("no residents")
        return
    author = random.choice(pool)
    is_child = author.get("kind") == "child"
    persona = (f"name={author.get('name')} ({author.get('name_ja')}), age {author.get('age')}"
               + (" (child)" if is_child else "")
               + f", from {author.get('origin_en')}, job {author.get('job_en')}, "
               f"district {author.get('district')}. Bio: {author.get('bio_en','')[:280]}")
    include_image = random.random() < FEED_IMAGE_PROB
    user_prompt = (
        f"You are this resident: {persona}\n"
        f"Write ONE brief social-media post (1-3 short sentences). "
        + ("Use simple childlike language. " if is_child else "")
        + "Return strict JSON: text_ja, text_en"
        + (", image_prompt (1 sentence describing a candid casual photo this person would attach — no text in image, no logos)"
           if include_image else "") + "."
    )
    msg = [
        {"role": "system", "content": "You write short social-media posts from MASAFY residents. " +
         CITY_CONTEXT + " The post should sound like a real person's quick thought. No hashtags."},
        {"role": "user", "content": user_prompt}
    ]
    post = call_chat(msg, json_mode=True)
    pid = datetime.datetime.now().strftime("%Y%m%d%H%M%S") + "-" + ''.join(random.choices('abcdefghijkmnpqrstuvwxyz', k=4))
    post_obj = {
        "id": pid,
        "ts": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
        "author_id": author["id"],
        "text_ja": post.get("text_ja", ""),
        "text_en": post.get("text_en", ""),
        "image": None,
    }
    if include_image and post.get("image_prompt"):
        os.makedirs(FEED_IMG_DIR, exist_ok=True)
        img_rel = f"feed/{pid}.webp"
        img_abs = os.path.join(ROOT, "assets", img_rel)
        try:
            gen_image(post["image_prompt"] + " Candid, casual look. No text in image, no logos.",
                      img_abs, "1024x1024", "medium")
            chown_safe(img_abs)
            post_obj["image"] = img_rel
        except Exception as e:
            print("feed image failed:", e)
    feed["posts"].append(post_obj)
    feed["posts"] = feed["posts"][-MAX_FEED:]
    save_json(FEED_JSON, feed)
    print("post added:", pid, "by", author.get("name"), "(image)" if post_obj["image"] else "")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "feed"
    if cmd == "news":
        gen_news(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == "feed":
        gen_feed()
    else:
        print("usage: generate.py news|feed")
        sys.exit(1)
