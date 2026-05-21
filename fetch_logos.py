import urllib.request
import re

try:
    dl_url = 'https://www.deeplearning.ai/wp-content/themes/deeplearning/assets/images/logo.svg'
    req = urllib.request.Request('https://www.deeplearning.ai/', headers={'User-Agent': 'Mozilla/5.0'})
    html = urllib.request.urlopen(req).read().decode('utf-8')
    icon_match = re.search(r'<link rel=\"(?:apple-touch-icon|icon|shortcut icon)\" .*?href=\"(.*?)\"', html)
    if icon_match:
        icon_url = icon_match.group(1)
        if not icon_url.startswith('http'):
            icon_url = 'https://www.deeplearning.ai' + icon_url
        print('Found DeepLearning icon:', icon_url)
        urllib.request.urlretrieve(icon_url, r'src\assets\deeplearning_logo.png')
    
    req2 = urllib.request.Request('https://www.anthropic.com/', headers={'User-Agent': 'Mozilla/5.0'})
    html2 = urllib.request.urlopen(req2).read().decode('utf-8')
    icon_match2 = re.search(r'<link rel=\"(?:apple-touch-icon|icon|shortcut icon)\" .*?href=\"(.*?)\"', html2)
    if icon_match2:
        icon_url2 = icon_match2.group(1)
        if not icon_url2.startswith('http'):
            if icon_url2.startswith('/'):
                icon_url2 = 'https://www.anthropic.com' + icon_url2
            else:
                icon_url2 = 'https://www.anthropic.com/' + icon_url2
        print('Found Anthropic icon:', icon_url2)
        urllib.request.urlretrieve(icon_url2, r'src\assets\anthropic_logo.png')
except Exception as e:
    print('Error:', e)
