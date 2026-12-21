"""Bundle the portfolio versions so sandboxed iframes can play local ads offline."""
import base64, json, mimetypes, re
from pathlib import Path

base = Path(__file__).resolve().parent
root = (base / 'dist' if (base / 'dist').is_dir() else base) / 'banners'
for html in root.glob('*/index.html'):
    folder = html.parent
    data = {}
    for image in (folder / 'images').glob('*'):
        if image.is_file():
            data['images/'+image.name]='data:'+mimetypes.guess_type(image.name)[0]+';base64,'+base64.b64encode(image.read_bytes()).decode()

    def inline(match):
        file = folder / match[1]
        code = file.read_text()
        if file.name == 'hoxton-v5.js':
            init = "hoxton.data = hoxton._getManifest('hoxton');"
            code = code.replace(init, init + '''
        const localImages = '''+json.dumps(data)+''';
        Object.values(hoxton.data).forEach(item => {
            if (item && localImages[item.value]) item.value = localImages[item.value];
        });''')
        return '<script>\n'+code.replace('</script>',r'<\/script>')+'\n</script>'

    source = re.sub(r'<!--.*?-->','',html.read_text(),flags=re.S)
    source = re.sub(r'<link [^>]*href="([^"]+\.css)"[^>]*>',lambda m:'<style>\n'+(folder/m[1]).read_text()+'\n</style>',source)
    source = re.sub(r'src="(images/[^"]+)"',lambda m:'src="'+data[m[1]]+'"',source)
    source = re.sub(r'<script [^>]*src="([^"]+)"[^>]*>\s*</script>',inline,source)
    (folder/'preview.html').write_text(source)
