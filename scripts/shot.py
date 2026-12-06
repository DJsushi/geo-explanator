import sys
from playwright.sync_api import sync_playwright
# usage: shot.py W H prefix [key:sectionIndex:js ...]   key "top" = page top
import os, shutil; S = os.environ.get('SHOT_DIR', 'shots'); os.makedirs(S, exist_ok=True)
W, H, prefix = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
steps = sys.argv[4:] or ['top']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'), headless=True,
        args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'])
    pg = b.new_page(viewport={'width': W, 'height': H}, reduced_motion='reduce' if os.environ.get('REDUCED') else 'no-preference')
    logs = []
    pg.on('console', lambda m: logs.append(f'{m.type}: {m.text}') if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: logs.append(f'pageerror: {e}'))
    pg.goto(os.environ.get('URL', 'http://localhost:5173/')); pg.wait_for_load_state('networkidle'); pg.wait_for_timeout(1500)
    for s in steps:
        parts = s.split(':', 2)
        key = parts[0]; idx = int(parts[1]) if len(parts) > 1 and parts[1] else 0
        js = parts[2] if len(parts) > 2 else ''
        if key == 'top': pg.evaluate('window.scrollTo(0,0)')
        else: pg.evaluate(f"document.querySelectorAll('#ch-{key} section')[{idx}].scrollIntoView({{block:'center'}})")
        pg.wait_for_timeout(1200)
        if js: pg.evaluate(js); pg.wait_for_timeout(1800)
        pg.screenshot(path=f'{S}/{prefix}-{key}{idx}.png')
        print('shot', f'{prefix}-{key}{idx}.png')
    print('LOGS:', logs or 'none')
    b.close()
