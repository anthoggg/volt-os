"""« Je suis protégé ? » : reprend le bilan de sécurité de Volt OS, qui vérifie sans rien changer."""
import re, subprocess


def bilan():
    try:
        t = subprocess.run(["bilan"], capture_output=True, text=True, timeout=60).stdout
    except (OSError, subprocess.TimeoutExpired):
        return None
    t = re.sub(r"\x1b\[[0-9;]*m", "", t).split("Ce que je ne peux pas")[0]
    l = []
    for x in t.splitlines():
        if m := re.match(r"\s*(OK|À FAIRE|INFO)\s+(.+)", x):
            l.append({"g": {"OK": "ok", "À FAIRE": "faire", "INFO": "info"}[m.group(1)], "v": m.group(2).strip(), "aide": ""})
        elif (m := re.match(r"\s*→\s*(.+)", x)) and l:
            l[-1]["aide"] = m.group(1).strip()
    return {"points": l, "ok": sum(x["g"] == "ok" for x in l), "total": sum(x["g"] != "info" for x in l)} if l else None


def dire(b):
    if not b:
        return "Je n'arrive pas à faire le bilan de sécurité."
    mal = [x for x in b["points"] if x["g"] == "faire"]
    if not mal:
        return f"Les {b['total']} protections vérifiées sont en place. Aucun PC n'est impiratable, mais le vôtre est bien fermé."
    return f"{b['ok']} protections sur {b['total']} sont en place. À corriger : " + " ; ".join(x["v"].split(" : ")[0].lower() for x in mal[:3]) + ". La marche à suivre est à l'écran."
