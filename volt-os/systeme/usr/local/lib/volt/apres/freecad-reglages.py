import FreeCAD as A
p = "User parameter:BaseApp/Preferences/"
for groupe, cle, valeur in (
    ("General", "Language", "French"),
    ("General", "AutoloadModule", "PartDesignWorkbench"),
    ("View", "NavigationStyle", "Gui::SolidWorksNavigationStyle"),
):
    g = A.ParamGet(p + groupe)
    if not g.GetString(cle, ""):
        g.SetString(cle, valeur)
A.saveParameter()
print("volt : réglages faits")
