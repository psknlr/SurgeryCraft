import sys
from PIL import Image, ImageDraw
d=sys.argv[1]; cols=int(sys.argv[2]) if len(sys.argv)>2 else 4; lo=int(sys.argv[3]) if len(sys.argv)>3 else 0; hi=int(sys.argv[4]) if len(sys.argv)>4 else 999
L=[l.split('\t') for l in open(d+'/list.txt').read().split('\n') if l][lo:hi]
im=[Image.open(a) for a,_ in L]; w,h=im[0].size; rows=(len(L)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*(h+16)),'black'); D=ImageDraw.Draw(S)
for i,(a,b) in enumerate(L):
    x,y=i%cols*w,i//cols*(h+16); S.paste(im[i],(x,y+16)); D.text((x+4,y+2),a[-6:-4]+' '+b,fill='white')
S.save(d+'/sheet.jpg',quality=88)
