"""Les fautes d'anglais les plus courantes chez un Français, reconnues en comparant la phrase dite et la phrase juste.
L'explication est écrite d'avance : elle est sûre, et elle renvoie à la bonne leçon."""
import re

PASSES = dict(x.split(">") for x in "go>went see>saw have>had has>had do>did make>made take>took buy>bought eat>ate come>came get>got give>gave know>knew think>thought say>said tell>told find>found leave>left feel>felt meet>met run>ran sleep>slept speak>spoke write>wrote drive>drove drink>drank begin>began break>broke bring>brought lose>lost pay>paid send>sent sit>sat spend>spent stand>stood teach>taught understand>understood win>won is>was am>was are>were".split())
ARTICLES, LIEUX = {"a", "an", "the"}, {"at", "on", "in"}


def expliquer(faux, juste):
    """Deux phrases déjà simplifiées (minuscules, sans contractions). Rend (explication, numéro de leçon) ou None."""
    f, j = faux.split(), juste.split()
    F, J, moins, plus = f" {faux} ", f" {juste} ", [x for x in f if x not in j], [x for x in j if x not in f]
    a = lambda m, t: re.search(m, t)
    if a(r" (have|has) ((\w+ )?\w+) (years|year)\b", F) and a(r" (am|is|are) ", J):
        return "Pour l'âge, l'anglais utilise être, et pas avoir : I am thirty.", 2
    if a(r" (am|is|are) agree ", F) and not a(r" (am|is|are) agree ", J):
        return "« Être d'accord » se dit to agree, sans be : I agree.", None
    if a(r" (since|for|during|from) ", F) and a(r" (have|has) ", J) and not a(r" (have|has) ", F):
        return "Pour dire « depuis », le verbe passe à have ou has et le participe. On met for devant une durée, et since devant une date.", 20
    if "since" in moins and "for" in plus:
        return "Devant une durée, « depuis » se dit for : for five years.", 20
    if "for" in moins and "since" in plus:
        return "Devant une date ou un moment précis, « depuis » se dit since : since Monday.", 20
    if a(r" did not \w+", F) and a(r" did not \w+", J) and moins and plus:
        return f"Après did, le verbe reste simple : {plus[0]}, et pas {moins[0]}.", 12
    if a(r" do not ", F) and a(r" does not ", J):
        return "Avec he, she, it, ou un prénom, on dit doesn't, et pas don't.", 3
    if a(r" there is ", F) and a(r" there are ", J):
        return "« Il y a » se dit there are quand il y a plusieurs choses.", 7
    if a(r" there are ", F) and a(r" there is ", J):
        return "« Il y a » se dit there is quand il n'y a qu'une seule chose.", 7
    if "more" in moins and any(x.endswith("er") or x == "worse" for x in plus):
        return "Un mot court prend er, sans more : taller, faster. Exceptions : better et worse.", 15
    if "more" in plus and any(x.endswith("er") for x in moins):
        return "Devant un mot long, on met more, sans er : more expensive.", 15
    if a(r" than i ", J) and a(r" that ", F) or ("than" in plus and ("that" in moins or "as" in moins)):
        return "Pour comparer, « que » se dit than : taller than me.", 15
    if a(r" if (\w+ )?\w+ (will|would) ", F) and not a(r" if (\w+ )?\w+ (will|would) ", J):
        return "Juste après if, on ne met jamais will ni would : if I have, if I had.", 21
    if a(r" (can|must|should|will|could|would) to ", F) and not a(r" (can|must|should|will|could|would) to ", J):
        return "Après can, must, should et will, le verbe vient directement, sans to.", 14
    if a(r" (am|is|are) \w+ing ", J) and not a(r" (am|is|are) \w+ing ", F):
        return "Pour une action en cours, on prend be et le verbe en ing : I am working.", 9
    if a(r" (am|is|are) \w+ing ", F) and not a(r"ing ", J):
        return "Pour une habitude, on garde le présent simple : I work, et pas I am working.", 9
    if a(r"^ (do|does|did|are|is|have|has) ", J) and not a(r"^ (do|does|did|are|is|have|has) ", F) or a(r" (what|where|when|why|how|who) (do|does|did) ", J) and not a(r" (what|where|when|why|how|who) (do|does|did) ", F):
        return "Pour poser une question, on commence par do, does, did, ou par be.", 4
    for x in moins:
        if PASSES.get(x) in plus and x not in ("is", "am", "are", "has"):
            return f"Au passé, {x} devient {PASSES[x]}.", 11
        if x in PASSES.values() and plus and a(r" (to|can|will|must|should) ", J):
            return f"Ici, le verbe reste simple : {plus[0]}.", 14
        if x + "ed" in plus or x + "d" in plus or (x.endswith("y") and x[:-1] + "ied" in plus):
            return "Pour parler du passé, le verbe prend ed.", 10
        if x + "s" in plus or x + "es" in plus or (x.endswith("y") and x[:-1] + "ies" in plus):
            e = re.escape(x)
            if a(rf" (he|she|it|who|everybody|everyone|nobody) ((always|often|never|also|still) )?{e} ", F) or a(rf" (my|his|her|our|your|the|this) \w+ {e} ", F):
                return "Avec he, she, it, ou un prénom, le verbe prend un s au présent.", 5
            if a(rf" (two|three|four|five|six|seven|eight|nine|ten|twenty|many|some|several|these|those|all|few) (\w+ )?{e} ", F):
                return "Il y en a plusieurs : le nom prend un s.", None
        if x.endswith("s") and x[:-1] in plus:
            return "Il n'y a pas de s ici : le verbe n'en prend qu'avec he, she et it, et un adjectif n'en prend jamais.", 5
    if {*moins, *plus} and {*moins, *plus} <= ARTICLES:
        return ("Il manque a, an ou the devant le nom : I am an operator." if not moins else "Ici, on ne met ni a, ni an, ni the." if not plus else "A devant une consonne, an devant une voyelle, the quand on sait duquel on parle."), None
    if {*moins, *plus} and {*moins, *plus} <= LIEUX:
        return "At pour une heure ou un endroit précis, on pour un jour, in pour un mois, une année ou un pays.", 6
    return None
