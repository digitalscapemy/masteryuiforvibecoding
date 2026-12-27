import sys
from PIL import Image
from rembg import remove,new_session
m=sys.argv[1]; im=Image.open('coach-black.webp').convert('RGB')
o=remove(im,session=new_session(m),post_process_mask=False); o.save(f'coach-{m}.png')
bg=Image.new('RGBA',o.size,(214,186,255,255)); bg.alpha_composite(o); bg.convert('RGB').resize((800,800)).save(f'chk-{m}.png')
