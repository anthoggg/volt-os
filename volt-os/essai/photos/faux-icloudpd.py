"""Le vrai icloudpd, mais devant un faux iCloud : vraies questions, vrais noms de fichiers, vraie reprise. Pour les essais seulement.
FAUX (dossier) : nombre, debit (octets/s), coupe (une erreur après n téléchargements), panne (plus d'Internet pour les photos), bloque (plus aucune réponse après n), grosse (numéro d'une vidéo de 90 Mo), web (accès bloqué)."""
import base64, hashlib, io, json, os, random, re, sys, time
import pyicloud_ipd.base as base
import icloudpd.authentication as auth
from pyicloud_ipd.exceptions import PyiCloudConnectionErrorException, PyiCloudFailedLoginException
from pyicloud_ipd.services.photos import PhotosService

D = os.environ["FAUX"]
def reglage(n, defaut=0):
    try: return int(open(f"{D}/{n}").read())
    except OSError: return defaut

def contenu(i, genre, cote=None):
    """Une vraie image, différente pour chaque numéro. Les vidéos sont des octets quelconques."""
    r = random.Random(f"{i}{genre}")
    if genre == "mov" and i == reglage("grosse", -1): return r.randbytes(90_000_000)
    if genre in ("mov", "heic"): return r.randbytes(r.randint(200_000, 900_000))
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (640, 480), tuple(r.randint(40, 220) for _ in "rgb")); ImageDraw.Draw(im).text((40, 40), f"{genre} {i}", fill="white")
    b = io.BytesIO(); e = Image.Exif()
    if genre == "jpg": e[306] = e[36867] = f"{2018 + i % 4}:07:14 12:00:00"
    im.save(b, "PNG" if genre == "png" else "JPEG", **({} if genre == "png" else {"exif": e})); return b.getvalue().ljust(7000, b"\0")  # même taille pour toutes

ident = lambda i: base64.b64encode(hashlib.sha1(b"%d" % i).digest()).decode()

def fiche(i):
    genre = ("heic", "jpg", "mov", "png", "modifiee", "jpg")[i % 6]
    nom = {"heic": f"IMG_{i:04}.HEIC", "jpg": f"IMG_{i % 7:04}.JPG" if i % 6 == 1 else f"img_{i % 7:04}.jpg", "mov": f"IMG_{i:04}.MOV", "png": f"Capture {i}.PNG", "modifiee": f"IMG_{i:04}.HEIC"}[genre]  # des « .JPG » portent le même nom
    uti = {"heic": "public.heic", "modifiee": "public.heic", "jpg": "public.jpeg", "mov": "com.apple.quicktime-movie", "png": "public.png"}[genre]
    def res(p, g, u):
        c = contenu(i, g); return {p + "Res": {"value": {"size": len(c), "downloadURL": f"https://faux/{i}/{g}", "fileChecksum": base64.b64encode(hashlib.sha1(c).digest()).decode()}}, p + "FileType": {"value": u}}
    m = {"itemType": {"value": uti}, "filenameEnc": {"value": base64.b64encode(nom.encode()).decode(), "type": "ENCRYPTED_BYTES"}, **res("resOriginal", "heic" if genre == "modifiee" else genre, uti)}
    if genre == "heic": m.update(res("resOriginalVidCompl", "mov", "com.apple.quicktime-movie"))
    date = int((1531569600 + (i % 4) * 365.25 * 86400) * 1000) + i
    a = {"masterRef": {"value": {"recordName": ident(i)}}, "assetDate": {"value": date}, "addedDate": {"value": date}}
    if genre == "modifiee": a.update(res("resJPEGFull", "jpgmodifiee", "public.jpeg"))
    return [{"recordType": "CPLMaster", "recordName": ident(i), "fields": m}, {"recordType": "CPLAsset", "recordName": f"A{i}", "fields": a}]

class Reponse:
    def __init__(s, j=None, c=b"", debut=0): s.j, s.c, s.ok, s.status_code, s.headers = j, c[debut:], True, 206 if debut else 200, {"Content-Length": str(len(c) - debut), **({"Content-Range": f"bytes {debut}-{len(c) - 1}/{len(c)}"} if debut else {})}
    def json(s): return s.j
    def iter_content(s, chunk_size=1, **_):
        for k in range(0, len(s.c), 65536):
            b = s.c[k:k + 65536]; d = reglage("debit"); d and time.sleep(len(b) / d); yield b
    def close(s): pass
    def __enter__(s): return s
    def __exit__(s, *a): pass

class Session:
    pris = 0
    def post(s, url, data=None, **_):
        q = json.loads(data)
        if url.endswith("/zones/list"): return Reponse({"zones": [{"zoneID": {"zoneName": z}} for z in (["PrimarySync"] + ["SharedSync-ABC"] * bool(reglage("partagees")) if "/private/" in url else [])]})
        z = q["batch"][0]["zoneID"] if "batch" in q else q["zoneID"]; debut, n = (1000, reglage("partagees")) if z["zoneName"].startswith("Shared") else (0, reglage("nombre", 24))
        if "batch" in q: return Reponse({"batch": [{"records": [{"fields": {"itemCount": {"value": n}}}]}]})
        if q["query"]["recordType"] == "CheckIndexingState": return Reponse({"records": [{"recordType": "CheckIndexingState", "fields": {"state": {"value": "RUNNING" if os.path.exists(f"{D}/classement") and (open(f"{D}/classement").read() in z["zoneName"]) else "FINISHED"}}}]})
        if os.path.exists(f"{D}/illisible") and "Shared" in z["zoneName"]: raise base.PyiCloudAPIResponseException("essai", "ACCESS_DENIED")
        d = next(f["fieldValue"]["value"] for f in q["query"]["filterBy"] if f["fieldName"] == "startRank")
        return Reponse({"records": [r for i in range(d, min(d + q["resultsLimit"] // 2, n)) for r in fiche(debut + i)]})
    def get(s, url, headers=None, **_):
        Session.pris += 1
        if (c := reglage("coupe")) and Session.pris > c:
            os.rename(f"{D}/coupe", f"{D}/coupe-faite"); raise PyiCloudConnectionErrorException("Cannot connect to Apple iCloud service")
        if (b := reglage("bloque")) and Session.pris > b: os.rename(f"{D}/bloque", f"{D}/bloque-fait"); time.sleep(999)
        if os.path.exists(f"{D}/panne"): raise PyiCloudConnectionErrorException("Cannot connect to Apple iCloud service")
        i, g = url.split("/")[-2:]; open(f"{D}/pris", "a").write(url + "\n")
        return Reponse(c=contenu(int(i), g), debut=int(re.search(r"\d+", (headers or {}).get("Range", "0"))[0]))

class Telephone:
    def __init__(s, i, n): s.id, s.obfuscated_number = i, n

class Service:
    requires_2sa = False
    def __init__(s, domaine, mail, mdp, *_, cookie_directory=None, **k):
        s.f = os.path.join(cookie_directory, "session"); s.session = Session(); s.user = {"accountName": mail}
        etat = open(s.f).read() if os.path.exists(s.f) else ""
        if not etat:
            time.sleep(.5); m = mdp()
            open(f"{D}/essais-mdp", "a").write("x")
            if m != "bon": raise PyiCloudFailedLoginException("Invalid email/password combination.")
            etat = "code"; open(s.f, "w").write(etat)
        s.requires_2fa = etat != "ok"
        if reglage("web"): raise PyiCloudFailedLoginException("Web access to iCloud data is disabled: enable 'Access iCloud Data on the Web' on your Apple device")
        s.photos = PhotosService("https://faux", s.session, {}, ignore_indexing_state=k.get("ignore_indexing_state", False), check_indexing_state=False)  # comme le vrai
    def get_trusted_phone_numbers(s): return [Telephone(1, "(•••) •••-••12"), Telephone(2, "•• •• •• •• 56")]
    def get_security_key_challenge(s): return None
    def trigger_push_notification(s): return True
    def send_2fa_code_sms(s, i): open(f"{D}/sms", "w").write(str(i)); return True
    def _v(s, c):
        time.sleep(.5); bon = c == "123456"
        open(s.f, "w").write("ok" if bon else ""); s.requires_2fa = not bon; return bon
    def validate_2fa_code(s, c): return s._v(c)
    def validate_2fa_code_sms(s, i, c): return s._v(c)

auth.PyiCloudService = Service
import pyicloud_ipd.services.photos as ph; ph.INDEXING_STATE_RETRY_DELAY_SECONDS = 0
if "--version" not in sys.argv: open(f"{D}/lancements", "a").write(" ".join(sys.argv[1:]) + "\n")
from icloudpd.cli import cli
sys.exit(cli())
