"""Actualiza videos.json: últimos vídeos y lo último de cada juego, en español e inglés."""
import json, os, re, sys, time, urllib.request, xml.etree.ElementTree as ET

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://www.youtube.com"
CANAL = "qqnrSDXcR0VfuvVZOe9wgg"
OTROS = "PLLvl06pv1jr3ANG5SgVUpqW--ewd9fsLV"
# Un vídeo es de un juego si su título contiene alguna de estas palabras.
JUEGOS = {"jjkpp": r"jjkpp|phantom parade", "elsword": r"elsword",
          "mlbb": r"mlbb|mobile legends", "pokemon": r"pok[eé]mon champions"}
N = {"a": "http://www.w3.org/2005/Atom", "y": "http://www.youtube.com/xml/schemas/2015"}

ESPERAS = [int(x) for x in os.environ.get("ESPERAS", "20,60,180,300").split(",")]   # si YouTube no responde, se reintenta

def bajar(ruta, esperas=()):
    p = urllib.request.Request(BASE + ruta, headers={"User-Agent": "Mozilla/5.0", "Cookie": "SOCS=CAI"})
    for s in [*esperas, None]:
        try:
            return urllib.request.urlopen(p, timeout=30).read()
        except OSError as e:
            if s is None: raise
            print("YouTube no responde:", e, "- se reintenta en", s, "s", flush=True)
            time.sleep(s)

def feed(lista, directo=False):
    try:
        xml = ET.fromstring(bajar("/feeds/videos.xml?playlist_id=" + lista, ESPERAS))
    except Exception as e:
        print("Aviso: no se pudo leer", lista, e)
        return []
    v = [{"id": e.find("y:videoId", N).text, "titulo": e.find("a:title", N).text,
          "fecha": e.find("a:published", N).text, "directo": directo} for e in xml.findall("a:entry", N)]
    return sorted(v, key=lambda x: x["fecha"], reverse=True)

def titulos(seccion, idioma):
    """Títulos tal como los muestra YouTube en ese idioma. Si falla, devuelve vacío."""
    try:
        html = bajar(f"/@deoxysn/{seccion}?hl={idioma}").decode("utf-8")
        datos = json.loads(re.search(r"var ytInitialData = (\{.*?\});</script>", html, re.S)[1])
    except Exception as e:
        print("Aviso: sin títulos en", idioma, seccion, e)
        return {}
    fin = {}
    def ver(o):
        if isinstance(o, list):
            for x in o: ver(x)
        elif isinstance(o, dict):
            l, r = o.get("lockupViewModel"), o.get("videoRenderer")
            try:
                if l: fin[l["contentId"]] = l["metadata"]["lockupMetadataViewModel"]["title"]["content"]
                if r: fin[r["videoId"]] = "".join(x["text"] for x in r["title"]["runs"])
            except (KeyError, TypeError): pass
            for x in o.values(): ver(x)
    ver(datos)
    return fin

viejo = json.load(open("videos.json", encoding="utf-8"))
conocidos = {v["id"]: v for v in viejo["ultimos"] + list(viejo["juegos"].values())}
videos, directos = feed("UULF" + CANAL), feed("UULV" + CANAL, True)
if not videos:
    sys.exit("No se han encontrado vídeos; se deja todo como estaba.")
T = {i: {**titulos("streams", i), **titulos("videos", i)} for i in ("es", "en")}

def ficha(v):
    c = conocidos.get(v["id"], {})
    f = {"id": v["id"]}
    for i in ("es", "en"):
        f[i] = c.get(i) or T[i].get(v["id"]) or v["titulo"]
        nuevo = T[i].get(v["id"])
        # En inglés no se pisa una traducción guardada con un título que YouTube da sin traducir.
        if nuevo and not (i == "en" and c.get("en") and nuevo == T["es"].get(v["id"])):
            f[i] = nuevo
    return {**f, "fecha": v["fecha"], "directo": v["directo"]}

todo = sorted(videos + directos, key=lambda x: x["fecha"], reverse=True)
juegos = dict(viejo["juegos"])
for clave, patron in JUEGOS.items():
    v = next((v for v in todo if re.search(patron, v["titulo"], re.I)), None)
    if v: juegos[clave] = ficha(v)
otros = feed(OTROS)
if otros:
    otros[0]["directo"] = any(d["id"] == otros[0]["id"] for d in directos)
    juegos["otros"] = ficha(otros[0])
with open("videos.json", "w", encoding="utf-8") as f:
    json.dump({"ultimos": [ficha(v) for v in videos[:5]], "juegos": juegos}, f, ensure_ascii=False, indent=1)

# --- Catálogo completo para el buscador (catalogo.json) ---
def lista_completa(lista, idioma):
    """Todos los vídeos de una lista, página a página, con el título en ese idioma."""
    fin, extra = {}, {"browseId": "VL" + lista}
    for _ in range(40):
        cuerpo = {"context": {"client": {"clientName": "WEB", "clientVersion": "2.20261201.00.00", "hl": idioma, "gl": "ES"}}, **extra}
        p = urllib.request.Request(BASE + "/youtubei/v1/browse?prettyPrint=false", json.dumps(cuerpo).encode(),
                                   {"Content-Type": "application/json", "User-Agent": "Mozilla/5.0", "Cookie": "SOCS=CAI"})
        datos, sigue = json.load(urllib.request.urlopen(p, timeout=30)), []
        def ver(o):
            if isinstance(o, list):
                for x in o: ver(x)
            elif isinstance(o, dict):
                r, l = o.get("playlistVideoRenderer"), o.get("lockupViewModel")
                if r:
                    fin[r["videoId"]] = "".join(x["text"] for x in r["title"]["runs"]); return
                if l:
                    fin[l["contentId"]] = l["metadata"]["lockupMetadataViewModel"]["title"]["content"]; return
                if o.get("continuationCommand", {}).get("token"): sigue.append(o["continuationCommand"]["token"])
                for x in o.values(): ver(x)
        ver(datos)
        if not sigue: break
        extra = {"continuation": sigue[-1]}
    return fin

try:
    antes = json.load(open("catalogo.json", encoding="utf-8"))
except Exception:
    antes = []
previo = {v["id"]: v for v in antes}
nuevo = []
try:
    for lista, directo in (("UULF", False), ("UULV", True)):
        es, en = lista_completa(lista + CANAL, "es"), lista_completa(lista + CANAL, "en")
        for i, t in es.items():
            e = en.get(i, t)
            if e == t: e = previo.get(i, {}).get("en") or conocidos.get(i, {}).get("en") or t
            nuevo.append({"id": i, "es": t, "en": e, **({"directo": True} if directo else {})})
except Exception as e:
    print("Aviso: no se pudo leer el catálogo completo:", e)
if len(nuevo) < len(antes) * .9:  # lectura incompleta: se conserva lo anterior y se añade lo último
    ids = {v["id"] for v in antes}
    nuevo = [{k: v for k, v in ficha(x).items() if k in ("id", "es", "en") or (k == "directo" and v)} for x in todo if x["id"] not in ids] + antes
with open("catalogo.json", "w", encoding="utf-8") as f:
    f.write("[\n" + ",\n".join(json.dumps(v, ensure_ascii=False) for v in nuevo) + "\n]\n")
print("Catálogo:", len(nuevo), "vídeos")
