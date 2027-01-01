// chiziq: 'jarima' - sariq 20, oq 100; 'nazorat' - oq chiziq bosilsa mashq bajarildi, sariq 20; 'yoq' - tekshirilmaydi
const M=(k,n,chiziq,joy,t,x)=>({k,n,chiziq,joy,t,...x});
export const MASHQ=[
M('start','START','yoq','START'),
M('piyoda','Piyodalar o‘tish joyi','yoq','Piyodalar o‘tish joyi',0,{stop:1}),
M('estakada','Balandlikka ko‘tarilish','yoq','Estakada boshi',0,{stop:1}),
M('burilish','90 gradusli burilishlar','jarima','90 gradusli burilish'),
M('chorraha','Svetoforli chorraha','yoq','Chorraha o‘rtasi',0,{stop:1}),
M('ilon','Ilon izi','jarima','Ilon izi, yengil','B'),M('ilon','Ilon izi','jarima','Ilon izi, yuk','CD'),
M('chorraha','Svetoforli chorraha','yoq','Chorraha o‘rtasi',0,{stop:1}),
M('garaj','Garajga kirish','nazorat','Boks, yengil','B'),M('garaj','Garajga kirish','nazorat','Boks, yuk','CD'),
M('garaj','Ikkinchi garaj','nazorat','Garaj (B)','B'),
M('chorraha','Svetoforli chorraha','yoq','Chorraha o‘rtasi',0,{stop:1}),
M('temir','Temir yo‘l kesishmasi','yoq','Temir yo‘l',0,{stop:1}),
M('tezlanish','Tezlanish bo‘lagi','yoq','Tezlanish boshi'),
M('avariya','Avariya holati','yoq','Avariya holati'),
M('yon','Yon tomonlama to‘xtash','nazorat','Yon parkovka 1'),
M('chorraha','Svetoforli chorraha','yoq','Chorraha o‘rtasi',0,{stop:1}),
M('finish','FINISH','yoq','FINISH')];
export const SARIQ=20,OQ=100,CHEGARA=100;
