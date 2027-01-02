"""L'explication simple de chaque famille de fautes : clé, nom, astuce, et les règles des deux moteurs qui y mènent."""
import re

A = [
    ("er", "« é » ou « er »", "Remplace le verbe par « vendre ». Si « vendu » marche, écris « é » : j'ai changé (j'ai vendu). Si « vendre » marche, écris « er » : il faut vérifier (il faut vendre).",
     r"ppas_avoir_|ppas_être_confusion|infi_|R_VAVOIR_VINF|FAIRE_VPPA|A_INFINITIF|AUX_ETRE_VCONJ|ppas_.*infi"),
    ("a", "« a » ou « à »", "Remplace par « avait ». Si ça marche, écris « a » : il a mangé (il avait mangé). Sinon, écris « à » : à la cantine.", r"conf_a_à|conf_à_a|A_A_ACCENT|A_ACCENT"),
    ("son", "« son » ou « sont »", "Remplace par « étaient ». Si ça marche, écris « sont » : les capteurs sont en panne (étaient en panne). Sinon, « son » : son casque.", r"conf_son_sont|conf_sont|SON_SONT|SONT_SON"),
    ("on", "« on » ou « ont »", "Remplace par « avaient ». Si ça marche, écris « ont » : ils ont fini (ils avaient fini). Sinon, « on » : on finit (il finit).", r"conf_on_ont|conf_ont|ON_ONT|ONT_ON"),
    ("sa", "« sa » ou « ça »", "Remplace par « cela ». Si ça marche, écris « ça » : ça va (cela va). Sinon, « sa » : sa voiture, comme « ma voiture ».", r"conf_sa_ça|conf_ça|conf_déterminant_fem_sing_verbe|SA_CA"),
    ("cest", "« c'est », « s'est », « ces » ou « ses »", "Si on peut dire « cela est », écris « c'est ». Si on peut dire « je me suis », écris « s'est » : elle s'est arrêtée. « Ces » montre plusieurs choses, « ses » veut dire les siens.", r"conf_ces_ses|conf_c_est|conf_s_est|conf_ses_ces|CES_CEST|CEST_|C_EST|SEST|S_EST"),
    ("ce", "« ce » ou « se »", "Devant un nom, c'est « ce » : ce matin. Devant un verbe, c'est souvent « se » : il se lève, comme « je me lève ».", r"conf_ce_|conf_se_|SE_CE|CE_SE"),
    ("ma", "« ma » ou « m'a »", "Remplace par « m'avait ». Si ça marche, écris « m'a » : il m'a dit (il m'avait dit). Sinon, « ma » : ma machine.", r"conf_m_a_ma|conf_ma_|conf_t_a_ta|conf_l_a_la|MA_M_A|AGREEMENT_EXCEPTIONS"),
    ("et", "« et » ou « est »", "Remplace par « était ». Si ça marche, écris « est » : il est tard (il était tard). Sinon, « et » : toi et moi.", r"conf_et_est|conf_est_et|ET_EST|EST_ET"),
    ("ou", "« ou » ou « où »", "Remplace par « ou bien ». Si ça marche, pas d'accent : thé ou café. Sinon, « où » parle d'un lieu ou d'un moment.", r"conf_ou_où|conf_où|OU_"),
    ("leur", "« leur » ou « leurs »", "Devant un verbe, « leur » ne prend jamais de s : je leur parle. Devant un nom au pluriel, il en prend un : leurs outils.", r"conf_leur|LEUR"),
    ("la", "« la », « là » ou « l'a »", "« L'a » se remplace par « l'avait » : il l'a vu. « Là » montre un endroit. Sinon, c'est « la ».", r"conf_là|conf_la_|LA_L_A"),
    ("peu", "« peu », « peut » ou « peux »", "« Peu » veut dire pas beaucoup. « Il peut », avec un t. « Je peux, tu peux », avec un x.", r"conf_peu|PEU_|PEUT"),
    ("quel", "« quel que soit » ou « quelque »", "Devant « soit », on écrit en deux mots, et « quel » s'accorde avec le nom : quelle que soit la pièce.", r"conf_quel_que|QUELQUE_SOIT"),
    ("participe", "La fin du participe passé", "Mets-le au féminin pour entendre la fin : une pièce prise, donc « pris » ; une tâche finie, donc « fini » ; une lettre écrite, donc « écrit ».", r"^$"),
    ("si", "« si » et le verbe", "Après « si », jamais de -rais : si j'avais su, j'aurais commandé.", r"vmode_si|^SI$|SI_"),
    ("malgre", "« malgré que »", "« Malgré que » ne se dit pas à l'écrit. Mets « bien que » ou « même si ».", r"malgré_que|MALGRE"),
    ("ne", "Le « ne » oublié", "À l'oral, on dit « c'est pas bon ». À l'écrit, il faut « ne » ou « n' » : ce n'est pas bon.", r"neg_|P_V_PAS|NEGATION"),
    ("accord-avoir", "Le participe passé avec « avoir »", "Cherche quoi ? Si la réponse est avant le verbe, on accorde : les pièces que j'ai contrôlées. Si elle est après, on n'accorde pas : j'ai contrôlé les pièces.", r"ppas_det_plur_COD|ppas_det_sing_COD|COD_que_avoir|QUE_AVOIR|ppas_.*COD"),
    ("accord-etre", "Le participe passé avec « être »", "Avec « être », on accorde avec qui fait l'action : la machine a été réparée, les vérins sont bloqués.", r"ppas_sujet_être|ppas_.*être|ETRE_VPPA|ppas_3|ppas_"),
    ("verbe", "L'accord du verbe", "Trouve qui fait l'action. Avec « tu », il y a presque toujours un s : tu es, tu viens. Avec « je », jamais de t : je dois. Avec « ils », c'est -ent ou -ont : ils mangent.", r"conj_|ACCORD_R_PERS|QUI_VCONJ|conf_je_non_verbe|conf_.*_non_verbe|PRONSUJ_NONVERBE|VOUS_NOUS|ACCORD_"),
    ("pluriel", "Le pluriel", "Après « les, des, ces, mes, deux, plusieurs », le nom prend un s : les contacts, deux capteurs. Regarde le petit mot juste avant.", r"gn_les|gn_nombre|gn_des|gn_ces_aux|gn_.*pluriel|gn_plusieurs|beaucoup"),
    ("genre", "Masculin ou féminin", "Le petit mot s'accorde avec le nom : une machine, un outil. Devant une voyelle, « ce » devient « cet » au masculin : cet outil.", r"gn_|D_N|AGREEMENT"),
    ("elision", "Devant une voyelle", "« Au » devient « à l' » devant une voyelle : à l'atelier. « Le » devient « l' » : l'automate.", r"eleu|élision|euph"),
    ("majuscule", "La majuscule", "Une phrase commence par une majuscule. Les jours et les mois n'en prennent pas : lundi, janvier.", r"maj|UPPERCASE|CASING"),
]
REGLES = [(k, re.compile(r)) for k, _, _, r in A]
NOM = {k: n for k, n, _, _ in A} | {"mot": "L'orthographe des mots", "autre": "Autres fautes"}
ASTUCE = {k: a for k, _, a, _ in A}


def cle(regle, genre="", faux="", juste=""):
    """La famille d'une faute. « a prit » et « a changer » ont la même règle, mais pas la même astuce."""
    if genre == "eleu":
        return "elision"
    k = next((k for k, r in REGLES if r.search(regle) or (genre and r.search(genre))), "autre")
    if k in ("er", "accord-etre", "accord-avoir") and faux[-1:] != juste[-1:] and "t" in (faux[-1:], juste[-1:]):
        return "participe"
    return k
