import sys,asyncio
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/'); out=sys.argv[2] if len(sys.argv)>2 else '/workspace/ofc/demo-shots'
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,vp,dpr,mob in [('desktop',{'width':1440,'height':900},1,False),('mobile',{'width':390,'height':844},2,True)]:
        ctx=b.new_context(viewport=vp,device_scale_factor=dpr,is_mobile=mob,has_touch=mob,reduced_motion='reduce')
        pg=ctx.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.goto(base+'/',wait_until='networkidle')
        pg.screenshot(path=f'{out}/{name}-01-hero-fold.png')
        h=pg.evaluate('document.documentElement.scrollHeight')
        y=0
        while y<h:
            pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(150); y+=600
        pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(500)
        pg.screenshot(path=f'{out}/{name}-02-full-page.png',full_page=True)
        # sticky bar (mobile)
        if mob:
            pg.evaluate("document.querySelector('#spaces').scrollIntoView()"); pg.wait_for_timeout(600)
            pg.screenshot(path=f'{out}/{name}-03-sticky-tour-button.png')
        # lightbox
        pg.evaluate("document.querySelector('#gallery').scrollIntoView()"); pg.wait_for_timeout(300)
        pg.click('.gallery button:nth-child(2)'); pg.wait_for_timeout(800)
        pg.screenshot(path=f'{out}/{name}-04-lightbox.png'); pg.keyboard.press('Escape')
        # form step 1 errors, then fill
        pg.evaluate("document.querySelector('#inquire').scrollIntoView()"); pg.wait_for_timeout(300)
        pg.click('[data-step="1"] [data-next]'); pg.wait_for_timeout(200)
        pg.screenshot(path=f'{out}/{name}-05-form-step1-errors.png')
        pg.fill('#f-name','Jordan Example'); pg.fill('#f-email','jordan@example.com'); pg.click('label.choice:has(input[name=type][value=Wedding])')
        pg.click('[data-step="1"] [data-next]'); pg.wait_for_timeout(200)
        pg.screenshot(path=f'{out}/{name}-06-form-step2.png')
        pg.fill('#f-date','2027-09-18'); pg.click('label.choice:has(input[name=flex][value="Any day that month"])')
        pg.click('[data-step="2"] [data-next]'); pg.wait_for_timeout(200)
        pg.fill('#f-guests','96'); pg.click('label.choice:has(input[name=budget][value="I have some room to move"])')
        pg.screenshot(path=f'{out}/{name}-07-form-step3.png')
        pg.wait_for_timeout(4200)
        pg.click('button[type=submit]'); pg.wait_for_url('**/confirmation/'); pg.wait_for_timeout(500)
        pg.screenshot(path=f'{out}/{name}-08-confirmation.png',full_page=True)
        pg.click('#slots label:nth-child(2)'); pg.click('#slotform button'); pg.wait_for_timeout(300)
        pg.screenshot(path=f'{out}/{name}-09-confirmation-slot-held.png',full_page=True)
        print(name,'console errors:',errs, 'horizontal overflow:',pg.evaluate('document.documentElement.scrollWidth>document.documentElement.clientWidth'))
        ctx.close()
    b.close()
