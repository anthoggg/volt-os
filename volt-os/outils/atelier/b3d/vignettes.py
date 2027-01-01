"""Assemble les vignettes des pièces en une seule image."""
import glob, json, os; from PIL import Image
RAC = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); l = sorted(os.path.basename(f)[:-4] for f in glob.glob(RAC + "/sortie/vig/*.png")); W, H, C = 176, 133, 8; im = Image.new("RGBA", (W * C, H * ((len(l) + C - 1) // C)))
for i, n in enumerate(l): im.paste(Image.open(f"{RAC}/sortie/vig/{n}.png").convert("RGBA").resize((W, H), Image.LANCZOS), (i % C * W, i // C * H))
im.save(RAC + "/page/vignettes.webp", quality=88, method=6); json.dump(l, open(RAC + "/src/vignettes.json", "w"))
