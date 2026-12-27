from PIL import Image
m = {
 '01-hero.png':('hero-1.webp',1600),'14-hero-2.png':('hero-2.webp',1600),'15-hero-3.png':('hero-3.webp',1600),
 '02-cat-stickers.png':('cat-stickers.webp',900),'03-cat-cards.png':('cat-cards.webp',700),'04-cat-packaging.png':('cat-packaging.webp',700),
 '05-cat-banners.png':('cat-banners.webp',700),'06-cat-apparel.png':('cat-apparel.webp',700),'07-finish-spotuv.png':('finish-spotuv.webp',700),
 '08-finish-whiteink.png':('finish-whiteink.webp',700),'09-bulk-boxes.png':('bulk-boxes.webp',600),'10-login-art.png':('login-art.webp',900),
 '11-cart-art.png':('cart-art.webp',420),'12-footer-flower.png':('footer-flower.webp',600),'13-checkout-art.png':('checkout-art.webp',420)}
import os
for src,(dst,w) in m.items():
    im=Image.open(src).convert('RGB'); h=round(im.height*w/im.width)
    im.resize((w,h),Image.LANCZOS).save('web/'+dst,'WEBP',quality=74,method=6)
    print(dst, os.path.getsize('web/'+dst)//1024,'KB')
