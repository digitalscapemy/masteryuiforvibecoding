import sys, glob
from PIL import Image
files = sorted(glob.glob('[0-9][0-9]-*.png'))
W=300
thumbs=[]
for f in files:
    im=Image.open(f).convert('RGB'); h=int(im.height*W/im.width); thumbs.append(im.resize((W,h)))
cols=5; rows=(len(thumbs)+cols-1)//cols; H=max(t.height for t in thumbs)
sheet=Image.new('RGB',(cols*W,rows*H),'white')
for i,t in enumerate(thumbs): sheet.paste(t,((i%cols)*W,(i//cols)*H))
sheet.save('_sheet.jpg',quality=80); print(len(files))
