import http.server,threading
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
import time,os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=[])
 p=b.new_page()
 p.on('pageerror',lambda e: print('ERROR',e))
 p.route('**/*',lambda r:r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
 for lang in ['','en/']:
  for width in [375,820,1440]:
   p.set_viewport_size(dict(width=width,height=864))
   for route in ['','compare/make-vs-zapier/','products/trello/','lab/']:
    p.goto('http://127.0.0.1:'+str(server.server_port)+'/'+lang+route)
    p.wait_for_selector('#panel',timeout=4000)
    if route=='lab/':
     for i in range(10):
      p.locator('#tools button').nth(i).click()
      if i==9:
       for j in range(8):p.locator('[name^=score]').nth(j).select_option(str(4-j//4))
      s=p.locator('#output').inner_text()
      if width==375 and lang:print(i,s[:100])
      assert s and p.locator("#output .row").count()>0,(i,s)
      if i==4:assert "2200" in s or "2,200" in s
      if i==8:assert "3924" in s or "3,924" in s
      if i==2:
       assert '1200' in s or '1,200' in s
       p.click('[data-action=save]');p.fill('[name=hours]','0');p.click('[data-action=load]');assert p.input_value('[name=hours]')=='12'
      if i==7:
       p.fill('[name=cached]','10001');assert p.locator('#output .row').count()==0
      if i==9:assert '80' in s and '60' in s
      assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(i,width)
    print(lang,route,width,p.evaluate('[document.documentElement.scrollWidth,performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd]'),flush=True)
