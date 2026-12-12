#!/usr/bin/env python3
"""Copy the live business details, prices and photos from the LAS VEGAS server
into this GitHub Pages site. Run hourly by .github/workflows/refresh.yml.
A failed download keeps the last good copy."""
import json, os, re, time, urllib.request

API = 'https://lasvegas-carwash.onrender.com'
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')


def get(path, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(API + path, timeout=90) as r:
                if r.status == 200:
                    return r.read()
        except Exception as e:
            print('retry', path, e)
        time.sleep(20 * (i + 1))  # the server may be waking up
    return None


def save(name, body):
    p = os.path.join(SITE, name)
    old = open(p, 'rb').read() if os.path.exists(p) else None
    if body != old:
        open(p, 'wb').write(body)
        print('updated', name)


def main():
    cfg = get('/site/config.js')
    if cfg and cfg.startswith(b'window.LV_SITE_SERVER='):
        save('config.js', cfg)
    for name in ('lipa.json', 'season.json'):
        b = get('/site/' + name)
        if b:
            try:
                json.loads(b)
                save(name, b)
            except ValueError:
                pass
    b = get('/site/data.json')
    if not b:
        return
    try:
        json.loads(b)
    except ValueError:
        return
    text = b.decode('utf-8')
    os.makedirs(os.path.join(SITE, 'media'), exist_ok=True)
    keep = set()
    for mid in sorted(set(re.findall(r'/site/media/([A-Za-z0-9_-]+)\.jpg', text))):
        f = os.path.join(SITE, 'media', mid + '.jpg')
        keep.add(mid + '.jpg')
        if not os.path.exists(f):
            img = get('/site/media/%s.jpg' % mid, tries=2)
            if img:
                open(f, 'wb').write(img)
                print('photo', mid)
            else:
                text = text.replace('/site/media/%s.jpg' % mid, API + '/site/media/%s.jpg' % mid)
    for f in os.listdir(os.path.join(SITE, 'media')):
        if f not in keep:
            os.remove(os.path.join(SITE, 'media', f))
    text = text.replace('"/site/media/', '"site/media/')
    save('data.json', text.encode('utf-8'))


if __name__ == '__main__':
    main()
