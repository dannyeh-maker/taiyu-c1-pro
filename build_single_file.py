import os

BASE = r"C:\Users\User\.gemini\antigravity\scratch\taiyu-c1-pro"

with open(os.path.join(BASE, "app_template.html"), "r", encoding="utf-8") as f:
    tpl = f.read()

def read_js(name):
    with open(os.path.join(BASE, name), "r", encoding="utf-8") as f:
        return f.read().replace("</script>", "<\\/script>")

out_html = tpl.replace("/*__INLINE_PRO_CONFIG__*/", read_js("pro_config.js"))
out_html = out_html.replace("/*__INLINE_LICENSE_ENGINE__*/", read_js("license_engine.js"))
out_html = out_html.replace("/*__INLINE_C1_CONTENT__*/", read_js("c1_content.js"))
out_html = out_html.replace("/*__INLINE_C2_MODULE__*/", read_js("c2_module.js"))
out_html = out_html.replace("/*__INLINE_TAILO_BASICS__*/", read_js("tailo_basics.js"))
out_html = out_html.replace("/*__INLINE_AUDIO_FEEDBACK__*/", read_js("audio_feedback.js"))
out_html = out_html.replace("/*__INLINE_MOE_AUDIO_MAP__*/", read_js("moe_audio_map.js"))
out_html = out_html.replace("/*__INLINE_CHECKER_ENGINE__*/", read_js("checker_engine.js"))
out_html = out_html.replace("/*__INLINE_MOE_QUIZ_BANK__*/", read_js("moe_quiz_bank.js"))
out_html = out_html.replace("/*__INLINE_MOE_EXTRA__*/", read_js("zh_taigi_lookup.js"))
out_html = out_html.replace("/*__INLINE_HANZI_DICT__*/", read_js("hanzi_dict.js"))
out_html = out_html.replace("/*__INLINE_ZH2TAIGI_DICT__*/", read_js("zh2taigi_dict.js"))
out_html = out_html.replace("/*__INLINE_ZH2TAIGI_ENGINE__*/", read_js("zh2taigi_engine.js"))
out_html = out_html.replace("/*__INLINE_VOCAB_DATA__*/", f"window.VOCAB_DATA = {read_js('vocab_data.json')};")

out_path = os.path.join(BASE, "index.html")
with open(out_path, "w", encoding="utf-8") as f:
    f.write(out_html)

size_kb = os.path.getsize(out_path) / 1024
print(f"Built Pro edition: {out_path} ({size_kb:.1f} KB)")
