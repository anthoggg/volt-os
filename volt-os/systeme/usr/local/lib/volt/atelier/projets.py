"""Fabrique les projets OpenPLC du poste virtuel : le câblage est fait, le programme est vide."""
import json, os, sys
E = ["VerinRentre", "VerinSorti", "BpDepart", "BpRearmement", "ArretOK", "PiecePresente", "PieceMauvaise", "ModeAuto", "FinTapis", "PressionOK"]
S = ["SortirVerin", "Soufflette", "VoyantVert", "VoyantRouge", "VoyantOrange", "MoteurTapis"]
def groupe(nom, fc, lettre, noms, type_):
    return {"id": nom.lower(), "name": nom, "functionCode": fc, "cycleTime": 20, "offset": "0", "length": len(noms), "errorHandling": "set-to-zero",
            "ioPoints": [{"id": f"{nom}_{i}", "name": f"{nom}_{i}", "type": type_, "iecLocation": f"%{lettre}X{i // 8}.{i % 8}", "alias": a} for i, a in enumerate(noms)]}
def projet(dossier, nom, langage):
    d = os.path.join(dossier, nom)
    def ecrire(f, t):
        f = os.path.join(d, f); os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, "w", encoding="utf-8").write(t if isinstance(t, str) else json.dumps(t, indent=2, ensure_ascii=False) + "\n")
    ecrire("project.json", {"meta": {"name": nom, "type": "plc-project"}, "data": {"pous": [], "dataTypes": [], "libraries": [], "configuration": {"resource": {
        "tasks": [{"name": "task0", "triggering": "Cyclic", "interval": "T#20ms", "priority": 1}], "instances": [{"name": "instance0", "program": "main", "task": "task0"}], "globalVariables": []}}}})
    ecrire("devices/configuration.json", {"deviceBoard": "OpenPLC Runtime v4", "communicationPort": "", "runtimeIpAddress": "127.0.0.1", "vendorScreenData": {}, "vendorScreenDataByBoard": {},
        "persistentStorage": {"enabled": False, "path": "", "flushSeconds": 5}, "persistentStorageByBoard": {}, "selectedPlatformOptions": {}, "vppPackagePinsByBoard": {},
        "targetDevice": {"orchestratorId": "", "deviceId": "", "deviceName": ""}})
    ecrire("devices/pin-mapping.json", {})
    ecrire("devices/remote/PosteVirtuel.json", {"name": "PosteVirtuel", "protocol": "modbus-tcp", "modbusTcpConfig": {"transport": "tcp", "host": "127.0.0.1", "port": 5020, "reconnect": True,
        "timeout": 1000, "slaveId": 1, "ioGroups": [groupe("Entrees", "2", "I", E, "Digital Input (Discrete Input)"), groupe("Sorties", "15", "Q", S, "Digital Output (Multiple Coils)")]}})
    corps = '{\n  "name": "main",\n  "rungs": []\n}\n' if langage == "ld" else "\n\n"
    ecrire(f"pous/programs/main.{langage}", f"PROGRAM main\n  VAR\n  END_VAR\n\n{corps}END_PROGRAM\n")
if __name__ == "__main__":
    for l, n in (("ld", "Poste-Ladder"), ("st", "Poste-ST")): projet(sys.argv[1], n, l)
