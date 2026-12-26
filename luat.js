// LUAT CHOI: khong dung toi man hinh, chay duoc ca trong Node de thu may dau may
(function(G){
'use strict';
let N=72;const GOI=10, TD=200, CAO=70,HCN=1.55;
const DOI=['','Thời Tăm Tối','Thời Phong Kiến','Thời Lâu Đài','Thời Đế Vương'];
const LINH={
 dan:{ten:'Dân làng',mau:32,cong:3,giap:0,gt:0,toc:1.75,tam:.9,nhip:1.4,gia:{thit:50},lau:7,nhin:6,mota:'Khai thác, xây dựng, tự vệ từ xa'},
 kiem:{ten:'Kiếm sĩ',mau:62,cong:7.5,giap:1,gt:1,toc:1.7,tam:1.0,nhip:1.3,gia:{thit:55,vang:20},lau:9,nhin:7,khac:{giao:1.35,lao:1.2},nhaHe:1.7,mota:'Bộ binh đa dụng, khắc lính giáo, phá nhà khá'},
 giao:{ten:'Lính giáo',mau:55,cong:5.5,giap:0,gt:0,toc:1.75,tam:1.15,nhip:1.3,gia:{thit:35,go:25},lau:8,nhin:7,doi:2,khac:{ky:3.2,sat:2.6,lada:2.4,cungky:2.2},mota:'Rẻ, khắc mọi loại kỵ binh'},
 cung:{ten:'Cung thủ',mau:36,cong:6,giap:0,gt:0,toc:1.8,tam:5.2,nhip:1.7,gia:{go:30,vang:35},lau:10,nhin:8,ban:1,doi:2,khac:{giao:2.1,kiem:1.25},mota:'Đánh xa, khắc lính giáo, sợ kỵ binh và lính ném lao'},
 lao:{ten:'Lính ném lao',mau:38,cong:3.5,giap:0,gt:4,toc:1.85,tam:4.6,min:1.1,nhip:1.8,gia:{thit:25,go:35},lau:9,nhin:8,ban:1,doi:2,khac:{cung:3,giao:1.5,cungky:2.6},mota:'Không tốn vàng, khắc cung thủ, chịu tên tốt. Không ném được khi địch áp sát'},
 sat:{ten:'Trinh sát',mau:72,cong:6,giap:0,gt:2,toc:3.1,tam:1.2,nhip:1.35,gia:{thit:80},lau:10,nhin:10,ngua:1,doi:2,khac:{tu:3,cung:1.5,dan:1.2,neda:1.6,noday:1.6,maybang:1.6,lao:1.5},mota:'Rất nhanh, nhìn xa, không tốn vàng, khắc tu sĩ'},
 ky:{ten:'Kỵ sĩ',mau:118,cong:11,giap:2,gt:2,toc:2.85,tam:1.2,nhip:1.35,gia:{thit:60,vang:75},lau:13,nhin:8,ngua:1,doi:3,khac:{cung:1.5,lao:1.4,dan:1.2,xe:1.5,neda:1.6,noday:1.6,maybang:1.6},mota:'Mạnh và nhanh, khắc cung thủ, sợ lính giáo'},
 lada:{ten:'Kỵ lạc đà',mau:105,cong:7,giap:0,gt:1,toc:2.95,tam:1.2,nhip:1.35,gia:{thit:55,vang:60},lau:12,nhin:8,ngua:1,doi:3,khac:{ky:2.5,sat:2.3,lada:1.4,cungky:1.9},mota:'Khắc kỵ binh địch, đuổi kịp mọi loại ngựa'},
 canve:{ten:'Cận vệ',mau:100,cong:13,giap:2,gt:2,toc:1.85,tam:1.15,nhip:1.35,gia:{thit:65,vang:55},lau:12,nhin:7,doi:3,khac:{giao:1.2},nhaHe:1.9,mota:'Lính riêng của Lâu đài, bộ binh mạnh nhất'},
 cungky:{ten:'Cung kỵ',mau:60,cong:6.5,giap:0,gt:1,toc:2.75,tam:4.4,nhip:1.9,gia:{go:40,vang:65},lau:13,nhin:8,ban:1,ngua:1,doi:3,khac:{kiem:1.2,canve:1.25,neda:1.5,noday:1.5},mota:'Vừa chạy vừa bắn, quấy rối rất giỏi, sợ lính giáo và lính ném lao'},
 tu:{ten:'Tu sĩ',mau:34,cong:0,giap:0,gt:0,toc:1.35,tam:5.6,nhip:1.2,gia:{vang:100},lau:20,nhin:9,doi:3,hoa:1,mota:'Chữa thương, cải đạo quân địch, mang thánh tích về Tu viện'},
 xe:{ten:'Xe phá thành',mau:240,cong:13,giap:0,gt:12,toc:1.05,tam:1.5,nhip:2.4,gia:{go:160,vang:75},lau:20,nhin:6,may:1,doi:3,chiNha:1,nhaHe:4,mota:'Phá nhà cực mạnh, gần như không sợ tên, không đánh được lính'},
 neda:{ten:'Xe ném đá',mau:75,cong:32,giap:0,gt:6,toc:1.05,tam:6.6,min:1.8,nhip:4.4,gia:{go:150,vang:125},lau:22,nhin:8,may:1,ban:2,no:1.15,doi:3,nhaHe:1.4,mota:'Ném đá trúng cả đám đông, trúng cả quân mình. Khắc cung thủ'},
 noday:{ten:'Nỏ lớn',mau:62,cong:16,giap:0,gt:6,toc:1.1,tam:6.4,min:1,nhip:3.4,gia:{go:80,vang:90},lau:18,nhin:8,may:1,ban:1,xuyen:1,doi:3,mota:'Mũi tên khổng lồ xuyên qua cả hàng quân. Mạnh nhất khi địch đứng dày, sợ kỵ binh'},
 maybang:{ten:'Máy bắn đá',mau:150,cong:125,giap:0,gt:8,toc:.95,tam:12,min:3,nhip:6.5,gia:{go:200,vang:200},lau:32,nhin:10,may:1,ban:2,no:.7,goi:1,doi:4,chiNha:1,nhaHe:1,mota:'Bắn xa hơn mọi công trình. Phải dừng lại lắp máy rồi mới bắn'},
 xebuon:{ten:'Xe buôn',mau:80,cong:0,giap:0,gt:1,toc:1.75,tam:1,nhip:1,gia:{go:100,vang:50},lau:16,nhin:5,hoa:1,doi:2,may:1,mota:'Đi về giữa Chợ của bạn và Chợ làng, chợ càng xa càng nhiều vàng'},
 vua:{ten:'Nhà vua',mau:150,cong:0,giap:1,gt:1,toc:2.1,tam:1,nhip:1.2,gia:{},lau:0,nhin:6,hoa:1,mota:'Không biết đánh. Vua chết là thua trận, nên cho vua nấp trong Lâu đài'},
 thuyenca:{ten:'Thuyền cá',mau:62,cong:0,giap:0,gt:2,toc:1.9,tam:1,nhip:1.4,gia:{go:50},lau:13,nhin:7,hoa:1,tau:1,mota:'Đánh cá ngoài khơi, chở về Bến cảng. Nhiều thức ăn mà không tốn ruộng'},
 tauchien:{ten:'Tàu chiến',mau:130,cong:8,giap:0,gt:4,toc:2.3,tam:6,nhip:2,gia:{go:90,vang:35},lau:16,nhin:9,ban:1,tau:1,doi:2,khac:{thuyenca:1.4},nhaHe:.6,mota:'Bắn xa, đánh được cả quân và nhà gần bờ'},
 tauhoa:{ten:'Tàu hoả',mau:145,cong:9,giap:0,gt:6,toc:2.6,tam:2.3,nhip:1.2,gia:{go:75,vang:50},lau:16,nhin:7,tau:1,doi:3,khac:{tauchien:1.8,thuyenca:2.2,tauhoa:1.1},nhaHe:1.1,mota:'Phun lửa tầm ngắn, khắc tàu chiến'}};
for(const k in LINH)LINH[k].lau*=3;Object.assign(LINH.dan,{lau:20,toc:1.1});
const DANH_DAN=[{ten:'đá',tam:3},{ten:'thương',tam:3.5,lao:1},{ten:'cung',tam:4.2},{ten:'nỏ',tam:4.6}].map((v,i)=>({...LINH.dan,ban:1,min:0,nhip:1.6,cong:2+i,vk:i+1,nhaHe:.45,...v,ten:LINH.dan.ten,vuKhi:v.ten}));
const NHA={
 chinh:{ten:'Nhà chính',o:4,mau:2400,doi:3,chua:15,gia:{go:275,da:100},lau:80,dan:10,nhin:9,nop:['go','vang','thit','da'],ban:{cong:7,tam:6.5,nhip:1.6},mota:'Luyện dân, nhận tài nguyên, lên đời'},
 nha:{ten:'Nhà dân',o:2,mau:420,gia:{go:30},lau:12,dan:8,nhin:4,mota:'Thêm chỗ ở cho 8 người'},
 coi:{ten:'Kho lương',o:2,mau:420,gia:{go:60},lau:14,nhin:5,nop:['thit'],ngon:['qua','lua'],mota:'Nơi nộp quả và lúa, mở Ruộng và nâng cấp ruộng. Dựng cạnh bụi quả'},
 kho:{ten:'Kho chứa',o:2,mau:420,gia:{go:60},lau:14,nhin:5,nop:['go','vang','da'],ngon:['thit'],mota:'Nơi nộp thịt, gỗ, vàng và đá, nâng cấp rìu và đào mỏ. Dựng sát rừng hoặc sát mỏ'},
 ruong:{ten:'Ruộng',o:3,mau:160,gia:{go:50},lau:10,nhin:3,di:1,can:'coi',mota:'Nguồn thức ăn lâu dài, mỗi ruộng một dân'},
 trai:{ten:'Trại lính',o:3,mau:1100,gia:{go:130},lau:24,nhin:6,mota:'Luyện kiếm sĩ, lính giáo'},
 ban:{ten:'Trường bắn',o:3,mau:1000,doi:2,can:'trai',gia:{go:140},lau:22,nhin:6,mota:'Luyện cung thủ, lính ném lao, cung kỵ'},
 chuong:{ten:'Chuồng ngựa',o:3,mau:1000,doi:2,can:'trai',gia:{go:140},lau:22,nhin:6,mota:'Luyện trinh sát, kỵ sĩ, kỵ lạc đà'},
 loren:{ten:'Lò rèn',o:2,mau:800,doi:2,gia:{go:120},lau:18,nhin:5,mota:'Nâng cấp vũ khí, tên, giáp'},
 cho:{ten:'Chợ',o:3,mau:900,doi:2,can:'coi',gia:{go:140},lau:22,nhin:6,mota:'Mua bán tài nguyên, làm xe buôn'},
 xuong:{ten:'Xưởng công thành',o:3,mau:1050,doi:3,can:'loren',gia:{go:180},lau:26,nhin:6,mota:'Đóng xe phá thành, xe ném đá, nỏ lớn'},
 ben:{ten:'Bến cảng',o:3,mau:1100,gia:{go:140},lau:24,nhin:7,nop:['thit'],tau:1,mota:'Đóng thuyền cá, tàu chiến. Đặt trên mặt nước sát bờ biển, chỉ có ở bản đồ Đảo lớn'},
 tuvien:{ten:'Tu viện',o:3,mau:1000,doi:3,gia:{go:160},lau:26,nhin:6,mota:'Luyện tu sĩ. Cất thánh tích ở đây để có vàng đều đặn'},
 daihoc:{ten:'Đại học',o:3,mau:1000,doi:3,gia:{go:190},lau:28,nhin:6,mota:'Nghiên cứu đường đạn, xây dựng, hoá học'},
 dai:{ten:'Lâu đài',o:4,mau:4300,doi:3,chua:20,gia:{da:500},lau:95,dan:20,nhin:11,ban:{cong:10,tam:8.2,nhip:1.5,so:4},mota:'Công trình mạnh nhất. Luyện Cận vệ, Máy bắn đá, chứa 20 quân'},
 thap:{ten:'Tháp canh',o:2,mau:820,gia:{go:40,da:100},lau:24,nhin:9,doi:2,chua:5,ban:{cong:9,tam:7.5,nhip:1.4},mota:'Tự bắn quân địch lại gần'},
 rao:{ten:'Hàng rào',o:1,mau:230,gia:{go:3},lau:3,nhin:2,rao:1,mota:'Rẻ, chặn đường quân địch. Giữ chuột kéo để xây một hàng'},
 congrao:{ten:'Cổng rào',o:1,mau:300,gia:{go:15},lau:6,nhin:3,rao:1,cong:1,mota:'Quân bạn đi qua được, quân địch thì không'},
 tuong:{ten:'Tường đá',o:1,mau:1000,doi:2,gia:{da:5},lau:5,nhin:2,rao:1,mota:'Rất bền, thường phải dùng máy công thành mới phá nổi. Giữ chuột kéo để xây một hàng'},
 cong:{ten:'Cổng đá',o:1,mau:1500,doi:2,gia:{da:25},lau:12,nhin:3,rao:1,cong:1,mota:'Quân bạn đi qua được, quân địch thì không'},
 kyquan:{ten:'Kỳ quan',o:5,mau:4200,doi:4,gia:{go:800,vang:800,da:500},lau:240,nhin:9,mota:'Xây xong và giữ được 4 phút là thắng trận'}};
for(const[k,q]of Object.entries({
 chinh:{gia:{go:200},lau:60,dan:4,can:'daihoc',mota:'Luyện dân, nhận mọi tài nguyên, lên đời. Muốn có cái thứ hai phải có Đại học'},
 nha:{gia:{go:30},lau:20,dan:4,mota:'Thêm chỗ ở cho 4 người'},
 coi:{gia:{go:120},lau:30,mota:'Nơi nộp quả và lúa. Có rồi mới xây được Chợ, Tháp canh, tường đá. Dựng cạnh bụi quả'},
 kho:{gia:{go:120},lau:30,mota:'Nơi nộp gỗ, vàng, đá và thịt thú săn. Dựng sát rừng, sát mỏ hoặc gần đàn thú'},
 ruong:{gia:{go:75},lau:30,doi:2,can:'cho',mota:'Cho 250 thức ăn rồi cạn. Bấm Ép ruộng trước khi cạn thì ruộng lại đầy, không tốn gì. Mỗi ruộng một dân'},
 trai:{gia:{go:125},lau:30},ban:{gia:{go:150},lau:40},chuong:{gia:{go:150},lau:40},
 cho:{gia:{go:150},lau:40,mota:'Mở Ruộng, nâng cấp chặt gỗ, đào mỏ, làm ruộng. Mua bán tài nguyên, làm xe buôn'},
 xuong:{gia:{go:200},lau:60,can:'ban'},tuvien:{gia:{go:200},lau:60,can:'cho'},daihoc:{gia:{go:175},lau:60,can:'cho'},
 ben:{gia:{go:100},lau:50},thap:{gia:{da:150},lau:80,can:'coi'},tuong:{gia:{da:5},lau:8,can:'coi'},cong:{can:'coi'},
 kyquan:{gia:{go:1000,vang:1000,da:1000}}}))Object.assign(NHA[k],q);
// thu: an co (cuu, bo) theo ve phe nao thay truoc; huou chay; lon rung danh tra; soi tu tan cong
const THU={cuu:{ten:'Cừu',mau:8,toc:1.15,thit:100,dan:1,nhin:3,mota:'Hiền. Cho dân đi tới sát, nó sẽ đi về phía ngược lại, lùa được về Nhà chính rồi hãy làm thịt.'},
 bo:{ten:'Bò',mau:16,toc:.95,thit:150,dan:1,nhin:3,mota:'Lùa được như cừu nhưng nhiều thịt hơn.'},
 huou:{ten:'Hươu',mau:10,toc:2.3,thit:150,mota:'Dân đứng phía nào, nó đi về phía ngược lại. Có thể lùa dần về Nhà chính.'},
 lon:{ten:'Lợn rừng',mau:120,cong:8,toc:.98,tam:1.0,nhip:1.6,duoi:30,thit:300,mota:'Rất nhiều thịt nhưng húc đau. Ném một phát rồi chạy về Nhà chính, nó sẽ đuổi theo.'},
 soi:{ten:'Sói',mau:28,cong:5,toc:2.05,tam:.95,nhip:1.2,duoi:9,rinh:4.2,thit:100,mota:'Thấy người là lao vào cắn. Có 100 thịt nhưng ôi rất nhanh.'}};
const SAN={tam:4.2,cong:5,nhip:1.5};
const LUYEN={chinh:['dan'],trai:['kiem','giao'],ban:['cung','lao','cungky'],chuong:['sat','ky','lada'],xuong:['xe','neda','noday'],ben:['thuyenca','tauchien','tauhoa'],tuvien:['tu'],cho:['xebuon'],dai:['canve','maybang']};
const LENDOI=[0,0,{gia:{thit:500},lau:120,tu:['coi','kho','trai','ben'],mota:'Cần 2 loại trong: Kho lương, Kho chứa, Trại lính, Bến cảng'},{gia:{thit:800},lau:140,tu:['ban','chuong','cho'],mota:'Cần 2 loại trong: Trường bắn, Chuồng ngựa, Chợ'},{gia:{thit:1000,vang:800},lau:160,tu:['xuong','tuvien','daihoc'],mota:'Cần 2 loại trong: Xưởng công thành, Tu viện, Đại học'}];
const C_=(thit,go,vang,lau,doi)=>({gia:Object.fromEntries(Object.entries({thit,go,vang}).filter(q=>q[1])),lau,doi});
const Q_=(gia,lau,doi)=>({gia,lau,doi});
const CONGNGHE={
 can:{ten:'Mài vũ khí',o:'loren',cap:[C_(110,0,40,22,2),C_(180,0,100,30,3),C_(280,0,180,40,4)],mota:'Quân đánh gần đánh thêm 1'},
 ten:{ten:'Tên sắt',o:'loren',cap:[C_(100,0,50,22,2),C_(170,0,110,30,3),C_(260,0,190,40,4)],mota:'Cung thủ, ném lao, tháp, lâu đài bắn thêm 1'},
 giap:{ten:'Giáp tốt',o:'loren',cap:[C_(120,0,40,24,2),C_(200,0,110,32,3),C_(300,0,190,42,4)],mota:'Mọi lính thêm 1 giáp'},
 ao:{ten:'Áo dày',o:'chinh',cap:[C_(0,0,50,15,1)],mota:'Dân thêm 15 máu, 1 giáp'},
 day:{ten:'Bánh xe',o:'cho',kt:1,cap:[Q_({thit:175,go:75},75,3)],mota:'Dân đi nhanh từ 1,1 lên 1,8'},
 canh:{ten:'Canh làng',o:'chinh',cap:[C_(70,0,0,14,2)],mota:'Công trình nhìn xa thêm 3 ô'},
 cay:{ten:'Thuần hoá',o:'cho',kt:1,ds:['Thuần hoá','Cày bừa','Thuỷ lợi'],cap:[Q_({thit:200,go:50},40,2),Q_({thit:250,go:75},75,3),Q_({thit:300,go:100},100,4)],mota:'Ruộng xây sau đó có thêm 75 thức ăn'},
 riu:{ten:'Nghề mộc',o:'cho',kt:1,ds:['Nghề mộc','Thợ khéo','Thợ cả'],cap:[Q_({thit:120,go:75},60,2),Q_({thit:170,go:150},80,3),Q_({thit:240,go:200},100,4)],mota:'Chặt gỗ thêm 0,2 mỗi giây, vác thêm 2 gỗ'},
 cuocv:{ten:'Đào vàng',o:'cho',kt:1,ds:['Đào vàng','Đúc tiền'],cap:[Q_({thit:120,go:100},50,2),Q_({thit:200,vang:100},60,4)],mota:'Đào vàng thêm 0,3 mỗi giây, vác thêm 3. Đúc tiền: mỏ vàng lâu cạn hơn 25%'},
 cuocd:{ten:'Đào đá',o:'cho',kt:1,ds:['Đào đá','Phá đá'],cap:[Q_({thit:100,da:50},30,2),Q_({thit:190,da:100},60,4)],mota:'Đào đá thêm 0,3 mỗi giây, vác thêm 3'},
 giaydep:{ten:'Giày chiến',o:'trai',cap:[C_(100,0,40,22,3)],mota:'Bộ binh đi nhanh hơn 10%'},
 chan:{ten:'Nuôi ngựa',o:'chuong',cap:[C_(150,0,50,24,3)],mota:'Kỵ binh chạy nhanh hơn 10%'},
 doanbuon:{ten:'Đoàn buôn',o:'cho',cap:[C_(120,0,80,22,3)],mota:'Xe buôn đi nhanh hơn 50%'},
 phuong:{ten:'Phường hội',o:'cho',cap:[C_(150,0,100,24,3)],mota:'Phí mua bán ở Chợ giảm từ 30% xuống 15%'},
 dandao:{ten:'Đường đạn',o:'daihoc',cap:[C_(0,200,110,30,3)],mota:'Tên bắn đón đầu, quân địch chạy cũng trúng'},
 xaydung:{ten:'Thợ xây',o:'daihoc',cap:[C_(130,150,0,28,3)],mota:'Công trình thêm 20% máu'},
 cancau:{ten:'Cần cẩu',o:'daihoc',cap:[C_(150,120,0,28,3)],mota:'Dân xây nhanh hơn 30%'},
 hoahoc:{ten:'Hoá học',o:'daihoc',cap:[C_(220,0,160,40,4)],mota:'Tên lửa: mọi loại tên, đá đánh thêm 1'},
 sungdao:{ten:'Sùng đạo',o:'tuvien',cap:[C_(0,0,120,28,3)],mota:'Tu sĩ thêm 50% máu, đi nhanh hơn 15%'},
 giacngo:{ten:'Giác ngộ',o:'tuvien',cap:[C_(0,0,130,28,3)],mota:'Tu sĩ hồi niềm tin nhanh hơn 50%'},
 lua:{ten:'Kiếm lửa',o:'dai',cap:[C_(250,0,200,36,4)],mota:'Cận vệ đánh lan ra xung quanh'},
 l_kiem:{linh:'kiem',ten:'Kiếm sĩ',o:'trai',ds:['Bộ binh giáp','Trường kiếm','Quán quân'],cap:[C_(100,0,40,24,2),C_(200,0,65,34,3),C_(420,0,240,50,4)]},
 l_giao:{linh:'giao',ten:'Lính giáo',o:'trai',ds:['Giáo dài','Kích binh'],cap:[C_(190,0,70,32,3),C_(280,0,240,42,4)]},
 l_cung:{linh:'cung',ten:'Cung thủ',o:'ban',ds:['Nỏ thủ','Nỏ nặng'],cap:[C_(130,0,90,30,3),C_(300,0,240,42,4)]},
 l_lao:{linh:'lao',ten:'Lính ném lao',o:'ban',ds:['Ném lao giáp','Ném lao tinh nhuệ'],cap:[C_(180,0,100,34,3),C_(300,0,200,42,4)]},
 l_sat:{linh:'sat',ten:'Trinh sát',o:'chuong',ds:['Khinh kỵ','Phiêu kỵ'],cap:[C_(140,0,50,28,3),C_(380,0,250,44,4)]},
 l_ky:{linh:'ky',ten:'Kỵ sĩ',o:'chuong',ds:['Thiết kỵ'],cap:[C_(330,0,280,50,4)]},
 l_lada:{linh:'lada',ten:'Kỵ lạc đà',o:'chuong',ds:['Lạc đà giáp'],cap:[C_(300,0,240,46,4)]},
 l_canve:{linh:'canve',ten:'Cận vệ',o:'dai',ds:['Cận vệ tinh nhuệ'],cap:[C_(400,0,300,48,4)]},
 l_xe:{linh:'xe',ten:'Xe phá thành',o:'xuong',ds:['Xe phá thành bọc sắt'],cap:[C_(300,0,150,44,4)]},
 l_tu:{linh:'tu',ten:'Tu sĩ',o:'tuvien',ds:['Đại tu sĩ'],cap:[C_(0,0,320,44,4)]},
 l_maybang:{linh:'maybang',ten:'Máy bắn đá',o:'dai',ds:['Máy bắn đá khổng lồ'],cap:[C_(0,350,300,50,4)]},
 luoica:{ten:'Lưới cá',o:'ben',kt:1,cap:[C_(120,80,0,22,2),C_(200,140,0,32,3)],mota:'Thuyền cá đánh nhanh hơn 25%'},
 l_cungky:{linh:'cungky',ten:'Cung kỵ',o:'ban',ds:['Cung kỵ nặng'],cap:[C_(360,0,240,46,4)]},
 l_noday:{linh:'noday',ten:'Nỏ lớn',o:'xuong',ds:['Nỏ khổng lồ'],cap:[C_(320,0,220,44,4)]},
 l_tauchien:{linh:'tauchien',ten:'Tàu chiến',o:'ben',ds:['Tàu chiến lớn','Tàu chiến bọc sắt'],cap:[C_(180,0,100,32,3),C_(340,0,240,44,4)]},
 l_tauhoa:{linh:'tauhoa',ten:'Tàu hoả',o:'ben',ds:['Tàu hoả nhanh'],cap:[C_(260,0,180,40,4)]},
 l_neda:{linh:'neda',ten:'Xe ném đá',o:'xuong',ds:['Xe ném đá lớn'],cap:[C_(350,0,250,48,4)]}};
// bac cuoi cung cua moi quan: hinh rieng + 1 kha nang rieng
const TINH={kiem:{giap:2,m:'thêm 2 giáp'},giao:{tam:.35,khacNgua:1.3,m:'đâm xa hơn, đánh kỵ binh mạnh thêm 30%'},cung:{doi:1,m:'cứ hai phát lại bắn kèm thêm một mũi tên'},lao:{tam:.9,m:'ném xa thêm 1 ô'},sat:{toc:1.12,m:'chạy nhanh hơn 12%'},ky:{giap:1,hoi:1.2,m:'thêm 1 giáp, tự hồi máu khi ngừng đánh'},lada:{toc:1.1,m:'chạy nhanh hơn 10%'},canve:{hoi:2.2,m:'tự hồi máu khi ngừng đánh'},cungky:{tam:.8,m:'bắn xa thêm 1 ô'},tu:{tam:1.6,m:'chữa thương, cải đạo từ xa thêm 2 ô'},xe:{toc:1.2,m:'lăn nhanh hơn 20%'},neda:{no:.4,m:'đá nổ rộng hơn'},noday:{tam:1,m:'bắn xa thêm 1 ô'},maybang:{nhip:.78,m:'bắn nhanh hơn 22%'},tauchien:{doi:1,m:'cứ hai phát lại bắn kèm thêm một mũi tên'},tauhoa:{tam:.6,m:'phun lửa xa hơn'}};
for(const k in CONGNGHE){const c=CONGNGHE[k];if(!['day','cay','riu','cuocv','cuocd'].includes(k))for(const q of c.cap)q.lau*=2;if(c.linh)c.mota='Mọi '+c.ten.toLowerCase()+' thêm 20% máu và sức đánh, kể cả quân đang có'}
// nam nuoc quai: moi vai tro linh la mot con rieng, khong co lao, lac da, cung ky; Can ve la trum
const QUAI={slime:'Lục Niêm Quái',scarecrow:'Thảo Nhân',hedgehog:'Vạn Châm Thú',hornet:'Độc Phong',beetle:'Thiết Giác Trùng',kslime:'Lục Niêm Vương',goblin:'Lục Yêu Tặc',mush:'Độc Cô Yêu',wisp:'U Linh Hỏa',bat:'Dạ Bức',wolf:'Dạ Lang',treant:'Nộ Thụ Vương',fskel:'Băng Cốt Binh',penguin:'Băng Nga Vệ',spider:'Tuyết Chu',frost:'Băng Tinh',yeti:'Tuyết Quái',golem:'Băng Nham Vương',crab:'Dung Nham Giải',lsnail:'Hỏa Loa Vệ',imp:'Hỏa Quỷ',skull:'Hỏa Khô Lâu',salamander:'Hỏa Long Tích',worm:'Viêm Cô Vương',ghost:'U Hồn',guard:'Ám Vệ',mage:'Ám Pháp Sư',grimoire:'Cấm Thư',gargoyle:'Thạch Tượng Quỷ',boss:'Diệt Đăng Vương',candle:'Tiểu Chúc'},QUAICU={slime:'Nhớt xanh',scarecrow:'Bù nhìn',hedgehog:'Nhím gai',hornet:'Ong bắp cày',beetle:'Bọ hung sừng',kslime:'Nhớt chúa',goblin:'Yêu tinh cướp',mush:'Nấm độc',wisp:'Ma trơi',bat:'Dơi đêm',wolf:'Sói đêm',treant:'Cổ thụ giận',fskel:'Xương băng',penguin:'Cánh cụt giận',spider:'Nhện băng',frost:'Tinh băng',yeti:'Cục tuyết',golem:'Golem băng',crab:'Cua dung nham',lsnail:'Ốc dung nham',imp:'Quỷ lửa',skull:'Sọ lửa',salamander:'Kỳ nhông lửa',worm:'Nấm dung nham',ghost:'Bóng ma',guard:'Vệ binh bóng tối',mage:'Pháp sư bóng tối',grimoire:'Sách nguyền',gargoyle:'Tượng quỷ đá',boss:'Chúa Tắt Đèn',candle:'Nến nhỏ'};
const KHONG=['lao','lada','cungky'],nq=(ten,ds,mota,o={})=>{const[kiem,giao,cung,sat,ky,canve]=ds.split(' ');return{...o,ten,mota,quai:{kiem,giao,cung,sat,ky,canve,tu:'candle'},mau:{canve:2.2,...o.mau},cong:{canve:1.6},giaLinh:{canve:2,...o.giaLinh}}};
const DANTOC={
 dong:nq('Thanh Nguyên','slime scarecrow hedgehog hornet beetle kslime',['Làm ruộng, hái quả nhanh hơn 20%','Lục Niêm Quái thêm 20% máu','Nhà dân rẻ hơn 25%'],{khai:{ruong:1.2,qua:1.2},mau:{kiem:1.2},giaNha:{nha:.75}}),
 rung:nq('U Lâm','goblin mush wisp bat wolf treant',['Chặt gỗ nhanh hơn 15%','Dạ Bức, Dạ Lang chạy nhanh hơn 12%','U Linh Hỏa bắn xa thêm từ Thời Lâu Đài'],{khai:{go:1.15},toc:{sat:1.12,ky:1.12},tam:{cung:.9}}),
 bang:nq('Hàn Băng','fskel penguin spider frost yeti golem',['Công trình thêm 20% máu','Băng Nga Vệ rẻ hơn 25%','Đào đá nhanh hơn 30%'],{nhaMau:1.2,giaLinh:{giao:.75},khai:{da:1.3}}),
 lua:nq('Xích Viêm','crab lsnail imp skull salamander worm',['Đào vàng nhanh hơn 18%','Dung Nham Giải thêm 20% máu','Xưởng công thành làm nhanh hơn 30%'],{khai:{vang:1.18},mau:{kiem:1.2},luyen:{xuong:1.3}}),
 thap:nq('Thực Nhật','ghost guard mage grimoire gargoyle boss',['Mọi nghiên cứu rẻ hơn 15%','Ám Vệ thêm 20% máu','Tiểu Chúc chữa thương nhanh gấp đôi'],{giaCN:.85,mau:{giao:1.2},toc:{cung:.85},chua:2}),
 viet:{ten:'Đại Việt',mota:['Cung thủ, lính ném lao thêm 20% máu','Nghiên cứu kinh tế không tốn gỗ','Thấy Nhà chính địch từ đầu trận'],mau:{cung:1.2,lao:1.2},ktKhongGo:1,lo:1},
 anh:{ten:'Anh',mota:['Làm thịt cừu, bò nhanh hơn 25%','Cung thủ bắn xa thêm từ Thời Lâu Đài','Trường bắn luyện nhanh hơn 20%'],khai:{cuu:1.25},tam:{cung:.9},luyen:{ban:1.2}},
 phap:{ten:'Pháp',mota:['Kỵ sĩ, trinh sát, lạc đà thêm 20% máu','Lâu đài rẻ hơn 25%','Hái quả nhanh hơn 20%'],mau:{ky:1.2,sat:1.2,lada:1.2},giaNha:{dai:.75},khai:{qua:1.2}},
 mong:{ten:'Mông Cổ',mota:['Săn hươu, lợn rừng nhanh hơn 40%','Trinh sát, kỵ lạc đà thêm 30% máu, cung kỵ thêm 20%','Máy công thành đi nhanh hơn 40%'],khai:{san:1.4},mau:{sat:1.3,lada:1.3,cungky:1.2},toc:{xe:1.4,neda:1.4,noday:1.4,maybang:1.4}},
 byz:{ten:'Byzantine',mota:['Công trình thêm 20% máu','Lính giáo, ném lao, kỵ lạc đà rẻ hơn 25%','Tu sĩ chữa thương nhanh gấp đôi'],nhaMau:1.2,giaLinh:{giao:.75,lao:.75,lada:.75},chua:2},
 tau:{ten:'Trung Hoa',mota:['Bắt đầu với 6 dân nhưng ít thức ăn và gỗ','Mọi nghiên cứu rẻ hơn 15%','Nhà chính cho thêm 5 chỗ ở'],them:3,giaCN:.85,choThem:5}};
for(const k of['viet','anh','phap','mong','byz','tau'])DANTOC[k].nguoi=Object.fromEntries(['kiem','giao','cung','lao','tu','vua','sat','ky','lada','cungky','canve'].map(l=>[l,k+'_'+l]));
for(const[k,v]of Object.entries({viet:'Tượng binh',anh:'Vệ binh Hoàng gia',phap:'Thánh kỵ sĩ',mong:'Khiếp Tiết quân',byz:'Vệ binh Varangian',tau:'Đại tướng'}))DANTOC[k].ve=v;
const TENT={viet:{kiem:'Thiên Tử quân',giao:'Thánh Dực quân',cung:'Liên châu nỏ thủ',lao:'Thần Lao quân',sat:'Phi Kỵ quân',ky:'Long Kỵ',lada:'Thiết Đà quân',cungky:'Thần Tiễn kỵ',canve:'Chiến tượng Hoàng gia',tu:'Quốc sư'},
 anh:{kiem:'Kiếm sĩ Hoàng gia',giao:'Kích binh Yeoman',cung:'Trường cung thủ',lao:'Lao thủ Hoàng gia',sat:'Khinh kỵ Hoàng gia',ky:'Hiệp sĩ Garter',lada:'Lạc đà Thập tự',cungky:'Kỵ xạ Hoàng gia',canve:'Vệ binh Vương miện',tu:'Giám mục'},
 phap:{kiem:'Kiếm sĩ Bách hợp',giao:'Kích binh Hiến binh',cung:'Nỏ thủ Hoàng gia',lao:'Lao thủ Bách hợp',sat:'Phiêu kỵ Pháp',ky:'Hiến binh kỵ sĩ',lada:'Lạc đà Bách hợp',cungky:'Kỵ xạ Bách hợp',canve:'Đại Thánh kỵ sĩ',tu:'Hồng y'},
 mong:{kiem:'Bạt Đô quân',giao:'Thiết Mâu quân',cung:'Thần xạ Mông Cổ',lao:'Lang Lao quân',sat:'Thám Mã Xích',ky:'Trọng kỵ Khả Hãn',lada:'Đà Kỵ Khả Hãn',cungky:'Mạn Cổ Đài',canve:'Đại Khiếp Tiết quân',tu:'Đại Tát mãn'},
 byz:{kiem:'Kiếm sĩ Scholae',giao:'Trọng thuẫn Skoutatoi',cung:'Cung thủ Hoàng cung',lao:'Lao thủ Hoàng cung',sat:'Kỵ binh Trapezitai',ky:'Thiết giáp Cataphract',lada:'Lạc đà Cataphract',cungky:'Kỵ xạ Hoàng cung',canve:'Đại vệ binh Varangian',tu:'Thượng phụ'},
 tau:{kiem:'Mạch Đao quân',giao:'Kim Ngô vệ',cung:'Thần Cơ nỏ thủ',lao:'Vũ Lâm lao thủ',sat:'Kiêu Kỵ quân',ky:'Hổ Báo kỵ',lada:'Tây Vực đà kỵ',cungky:'Vũ Lâm kỵ xạ',canve:'Đại Nguyên soái',tu:'Quốc sư'}},
 TENTQ={slime:'Hoàng Kim Niêm Quái',scarecrow:'Huyết Nguyệt Thảo Nhân',hedgehog:'Lam Tinh Vạn Châm Thú',hornet:'Xích Kim Độc Phong',beetle:'Thanh Giáp Giác Trùng',kslime:'Thái Cổ Niêm Vương',goblin:'Yêu Tặc Thủ Lĩnh',mush:'Huyễn Quang Cô Yêu',wisp:'Tử Linh Hỏa',bat:'Huyết Dạ Bức',wolf:'Bạch Lang Vương',treant:'Thiên Niên Thụ Vương',fskel:'Hàn Ngục Cốt Binh',penguin:'Đế Nga Vệ',spider:'Cực Quang Tuyết Chu',frost:'Vĩnh Hằng Băng Tinh',yeti:'Bạo Tuyết Cự Quái',golem:'Vạn Niên Băng Nham Vương',crab:'Hắc Diệu Dung Giải',lsnail:'Địa Hỏa Loa Vệ',imp:'Luyện Ngục Hỏa Quỷ',skull:'Lam Diễm Khô Lâu',salamander:'Hắc Long Tích',worm:'Địa Tâm Cô Vương',ghost:'Oán Linh Vương',guard:'Vĩnh Dạ Ám Vệ',mage:'Đại Pháp Sư',grimoire:'Thượng Cổ Cấm Thư',gargoyle:'Hắc Diện Thạch Quỷ',boss:'Vĩnh Dạ Đế Vương',candle:'Trường Minh Chúc'};
const nguoiU=u=>DANTOC[u.nuoc]?.nguoi?.[u.loai]||(u.loai==='vua'&&DANTOC[u.nuoc]?.quai?'quai_vua':'');
const quaiU=u=>{const q=DANTOC[u.nuoc]?.quai?.[u.loai];return q?q+(u.p2?'2':''):''};
const heC=d=>1+.16*(d-1);
const TOCDO={go:.55,vang:.45,da:.45,thit:.45,ca:.6,ruong:.4,san:.45};
const NOP={go:'kho',vang:'kho',da:'kho',thit:'coi'},THANG=240,NHIPLAM=1.2;
// mon an phan theo nguon: qua, lua, thit; dan chi nop dung kho nhan mon do
const nhanDo=(D,u)=>u.vacLoai==='thit'&&u.loai==='dan'?(D.ngon?D.ngon.includes(u.ngon||'qua'):!!D.nop?.includes('thit')&&!D.tau):!!D.nop?.includes(u.vacLoai);
const KHO={de:{ten:'Dễ',he:.75,dan:16,dot:6,cho:660,nghi:2.4},vua:{ten:'Vừa',he:1,dan:32,dot:7,cho:430,nghi:1.4},kho:{ten:'Khó',he:1.4,dan:44,dot:8,cho:330,nghi:.8}};
function ngau(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const kc=(a,b,c,d)=>Math.hypot(a-c,b-d);
const TOC=u=>LINH[u.loai]?LINH[u.loai].toc*(u.hs||1):THU[u.loai].toc;const tru_=(g,k)=>{const r={};for(const q in g)r[q]=Math.round(g[q]*k);return r};
const CO=[[72,'Tí hon'],[96,'Nhỏ'],[120,'Vừa'],[144,'Lớn'],[200,'Khổng lồ'],[250,'Cực đại']];
class Tran{
 chanNui(x,y){return this.chan[x+y*N]&&!this.tn[x+y*N]}
 constructor(o={}){
  N=+o.co||72;this.co=N;
  this.hat=o.hat??(Math.random()*1e9|0); this.r=ngau(this.hat); this.kho=o.kho||'vua'; this.t=0; this.id=1; this.linh=[]; this.nha=[]; this.ten=[]; this.sk=[]; this.xong=null; this.map=new Map(); this.may=[];
  this.chan=new Uint8Array(N*N); this.tn=new Array(N*N).fill(null); this.nen=new Uint8Array(N*N); this.oNha=new Array(N*N).fill(null); this.thuy=new Uint8Array(N*N).fill(1); this.cao=new Float32Array((N+1)*(N+1)); this.coDoi=false; this.coBien=false; this.thu=[];this.sao=[]; this.luoi=new Map();this.dh=new Uint8Array(N*N);this.nui=[];this.capO=new Uint8Array(N*N);this.oV=[];this.doc=new Map();this.coCap=false;
  this.che=o.che||'chuan';this.bando=o.bando||'dong';this.cp=[new Uint8Array(N*N),new Uint8Array(N*N)];this.cH=this.chan;this.dv=[];this.choLang=[];this.dem=null;const DT=Object.keys(DANTOC);
  this.phe=[0,1].map(i=>({i,...(this.che==='giau'?{thit:20000,go:20000,vang:10000,da:5000}:this.che==='vua'?{thit:500,go:500,vang:0,da:250}:{thit:200,go:200,vang:0,da:150}),dt:(i?o.dtB:o.dt)||(D=>D[(this.hat+i*3+(i?1:0))%D.length])(DT.filter(k=>!i||k!==o.dt)),giaC:{thit:100,go:100,da:130},doi:1,len:0,he:1,cn:Object.fromEntries(Object.keys(CONGNGHE).map(k=>[k,0])),baoDong:0,tk:{thu:0,giet:0,mat:0,xay:0,luyen:0,pha:0,doi:[],r:{go:0,thit:0,vang:0,da:0}},thay:new Uint8Array(N*N)})); this.ver=0;this.truong=new Map();this.hoiTr=new Map();this.nut=0;
  if(o.tudong) this.may.push(new May(this,0,o.khoA||'vua')); this.may.push(new May(this,1,this.kho)); this.phe[1].he=KHO[this.kho].he; if(o.tudong) this.phe[0].he=KHO[o.khoA||'vua'].he;
  for(const P of this.phe){P.D=DANTOC[P.dt];if(P.D.them&&this.che!=='giau'){P.thit-=150;P.go-=70}}
  this.taoMap(o); this.capNhatNhin();
 }
 // do cao mat dat tai (x,y), noi muot giua bon goc o
 doCao(x,y){if(this.coCap&&x>=0&&y>=0&&x<N&&y<N){const c=this.capO[(x|0)+(y|0)*N];if(c===1)return HCN;if(c){const d=(c-2)/3|0,i=(c-2)%3,u=x%1,v=y%1;return HCN*(1-(i+(d===0?u:d===1?v:d===2?1-u:1-v))/3)}}return this.doDat(x,y)}
 doDat(x,y){if(!this.coDoi)return 0;x=x<0?0:x>N-.001?N-.001:x;y=y<0?0:y>N-.001?N-.001:y;const i=x|0,j=y|0,u=x-i,v=y-j,k=i+j*(N+1),C=this.cao;return(C[k]*(1-u)+C[k+1]*u)*(1-v)+(C[k+N+1]*(1-u)+C[k+N+2]*u)*v}
 cheo(a,v){if(!this.coDoi&&!this.coCap)return 0;const d=this.doCao(a.cx??a.x,a.cy??a.y)-this.doCao(v.cx??v.x,v.cy??v.y);return d>.35?1:d<-.35?-1:0}
 taoDoi(r){const C=this.cao;C.fill(0);const G=this.goc,D=[];const thu=(cx,cy,R,H)=>{if(G.some(g=>kc(g.x,g.y,cx,cy)<R+9.5)||this.choLang.some(b=>kc(b.cx,b.cy,cx,cy)<R+3))return;for(let y=Math.max(0,cy-R-3|0);y<Math.min(N,cy+R+3);y++)for(let x=Math.max(0,cx-R-3|0);x<Math.min(N,cx+R+3);x++)if((this.nen[x+y*N]||this.dh[x+y*N])&&kc(x,y,cx,cy)<R+(this.dh[x+y*N]===1?.5:2.5))return;if(D.some(q=>kc(q[0],q[1],cx,cy)<q[2]+R+1.5||kc(N-q[0],N-q[1],cx,cy)<q[2]+R+1.5)||kc(cx,cy,N/2,N/2)>1&&kc(cx,cy,N-cx,N-cy)<2*R+1.5)return;D.push([cx,cy,R,H,r()*6])};
  const cn=this.bando==='nui';if(this.bando!=='rung')thu(N/2,N/2,7.5,cn?1.9:1.25);for(let k=0;k<(cn?420:160)*(N/72)**2&&D.length<(cn?8:this.bando==='rung'?4:5)*(N/72)**2;k++){const R=5.2+r()*2.2;thu(6+r()*(N-12),6+r()*(N-12),R,(cn&&R>6.2?1.6:1)+r()*.35)}
  for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){let h=0;for(const[a,b,R,H,f]of D)for(const s of[1,-1]){const cx=s>0?a:N-a,cy=s>0?b:N-b,dx=(x-cx)*s,dy=(y-cy)*s,g=Math.atan2(dy,dx),d=Math.hypot(dx,dy),R1=R*(1+.10*Math.sin(g*3+f)+.05*Math.sin(g*5+f*2)),q=Math.max(0,Math.min(1,(R1-d)/(H>1.5?4.8:3.7)));h=Math.max(h,H*q*q*(3-2*q))}C[x+y*(N+1)]=h}
  this.coDoi=D.length>0;this.doi_=D}
 // luoi di cua tau: nuoc noi lien thanh bien lon, cach bo mot o
 taoBien(){const n=new Uint8Array(N*N);for(let i=0;i<N*N;i++)n[i]=this.nen[i]||this.dh[i]===2?1:0;const D=new Uint8Array(N*N);let T=[];for(let i=0;i<N*N;i++)if(n[i]&&!D[i]){const Q=[i],B=[i];D[i]=1;while(Q.length){const k=Q.pop(),x=k%N,y=k/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=x+a+(y+b)*N;if(this.trong(x+a,y+b)&&n[j]&&!D[j]){D[j]=1;Q.push(j);B.push(j)}}}if(B.length>T.length)T=B}
  this.thuy.fill(1);this.coBien=T.length>300;if(!this.coBien)return;this.bien=new Uint8Array(N*N);for(const i of T)this.bien[i]=this.dh[i]===2?0:1;for(const i of T){const x=i%N,y=i/N|0;let o=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.trong(x+a,y+b)&&!n[x+a+(y+b)*N])o=1;this.thuy[i]=o||this.dh[i]===3?1:0}this.daNgam()}
 // song / eo bien chay cheo giua hai nha: tra 1 nuoc, 2 bai da can, 0 dat
 songO(x,y){const s=(x+y)-(N-1),eo=this.bando==='eo',v=(x-y)/1.414+(eo?2.2:3.6)*Math.cos(this.pha_)*Math.sin(s*.105)+1.1*Math.sin(s*.27),w=(eo?7.4:3.1)+.7*Math.cos(s*.31+0)+.5*Math.cos(s*.83);if(Math.abs(v)>w)return 0;
  const g=Math.abs(Math.abs(s)-(eo?0:0)),hai=Math.abs(g-(N-1-17)),b=(eo?3.4:4.2)+Math.cos(v*1.3)*.7;return g<b+1.4||hai<b+1.2?2:1}
 // nui don, day vach da; doi xung hai nua ban do; khong chan loi, khong sat nha
 taoNui(r,A,c0){const B={x:N-1-A.x,y:N-1-A.y},S=this.nui,cn=this.bando==='nui',tr=(x,y,o)=>{if(x<1||y<1||x+o>=N||y+o>=N)return 0;for(let j=0;j<o;j++)for(let i=0;i<o;i++){const a=x+i,b=y+j,k=a+b*N;if(this.giuT.has(k)||this.nen[k]||this.dh[k]||this.tn[k]&&this.tn[k].loai!=='go'||kc(a,b,A.x,A.y)<14||kc(a,b,B.x,B.y)<14||kc(a,b,N/2,N/2)<9||kc(a,b,c0+1,c0+1)<6||kc(a,b,N-2-c0,N-2-c0)<6)return 0}return 1};
  const dat=(x,y,o,l)=>{const X=N-o-x,Y=N-o-y;if(!tr(x,y,o)||!tr(X,Y,o)||Math.abs(X-x)<o+1&&Math.abs(Y-y)<o+1)return 0;const k=r()*3|0;for(const[a,b]of[[x,y],[X,Y]]){for(let j=0;j<o;j++)for(let i=0;i<o;i++){const q=a+i+(b+j)*N;this.tn[q]=null;this.chan[q]=1;this.dh[q]=1}S.push({x:a,y:b,o,l,k,cx:a+o/2,cy:b+o/2})}return 1};
  const f2=(N/72)**2;this.taoCao(r,tr,Math.round((cn?2:this.bando==='rung'||this.laSong?0:1)*N/72));
  const xa=(x,y,d)=>!S.some(q=>kc(q.cx,q.cy,x,y)<d);let day=Math.round((cn?5:this.bando==='rung'?1:this.laSong?1:2)*f2),don=Math.round((cn?5:1)*f2);
  for(let k=0;k<160*f2&&day>0;k++){let x=5+r()*(N-10)|0,y=5+r()*(N-10)|0,a=r()*6.28,n=3+(r()*3|0),c=0;if(!xa(x,y,10))continue;for(let i=0;i<n;i++){if(!dat(x,y,2,'vach'))break;c++;a+=(r()-.5)*.9;const dx=Math.cos(a),dy=Math.sin(a);if(Math.abs(dx)>Math.abs(dy)){x+=2*Math.sign(dx);y+=Math.round(dy*1.4)}else{y+=2*Math.sign(dy);x+=Math.round(dx*1.4)}}if(c>1)day--}
  for(let k=0;k<200*f2&&don>0;k++){const o=don%2?4:3,x=4+r()*(N-10)|0,y=4+r()*(N-10)|0;if(xa(x+o/2,y+o/2,8)&&dat(x,y,o,'nui'))don--}}
 // cao nguyen 6x5..6 o: vien vach chan loi, hai dau co doc rong hai o, hai ben doc la vai da. cap: 1 mat tren, 2+huong*3+bac la doc
 taoCao(r,tr,so){for(let t=0;t<400&&so>0;t++){const W=6,H=5+(r()*2|0),tr_=r()<.5,A=W+6,wx=tr_?A:H,wy=tr_?H:A,x0=2+r()*(N-wx-4)|0,y0=2+r()*(N-wy-4)|0,X0=N-wx-x0,Y0=N-wy-y0;if(Math.abs(X0-x0)<wx+2&&Math.abs(Y0-y0)<wy+2)continue;let ok=1;for(let j=-1;j<=wy&&ok;j++)for(let i=-1;i<=wx;i++)if(!tr(x0+i,y0+j,1)||!tr(X0+i,Y0+j,1)){ok=0;break}if(!ok)continue;
   const q0=r()*(H-3)|0,q1=H-4-q0;for(const[bx,by]of[[x0,y0],[X0,Y0]]){for(let a=0;a<A;a++)for(let q=0;q<H;q++){const p=a>=3&&a<3+W,sau=a<3,g=sau?q1:q0;if(!p&&(q<g||q>g+3))continue;const k=(tr_?bx+a:bx+q)+(tr_?by+q:by+a)*N;this.tn[k]=null;this.chan[k]=0;
      if(p){const cua=a===3&&(q===q1+1||q===q1+2)||a===W+2&&(q===q0+1||q===q0+2),v=(a===3||a===W+2||q===0||q===H-1)&&!cua;this.dh[k]=v?1:4;this.chan[k]=v?1:0;this.capO[k]=1;this.oV.push(k)}
      else{const i=sau?2-a:a-3-W,d=tr_?(sau?2:0):(sau?3:1),giua=q===g+1||q===g+2,dau=q===g+1;this.dh[k]=giua?5:1;this.chan[k]=giua?0:1;if(giua){this.capO[k]=2+d*3+i;if(i===2){const[ux,uy]=[[1,0],[0,1],[-1,0],[0,-1]][d];for(let e=1;e<=3;e++)for(let w=-1;w<=1;w++){const a_=k%N+ux*e+uy*w,b_=(k/N|0)+uy*e+ux*w;if(!this.trong(a_,b_))continue;const m=a_+b_*N;if(this.tn[m]&&this.tn[m].loai==='go'){this.tn[m]=null;this.chan[m]=0}this.giuT.add(m)}}}this.doc.set(k,{d,i,s:giua?((d===0||d===3)===dau?0:1):((d===0||d===3)===(q===g)?-1:-2)})}}
     this.nui.push({x:bx,y:by,o:6,l:'cao',k:0,cx:bx+wx/2,cy:by+wy/2})}
   this.coCap=true;so--}}
 // da ngam nho len ngoai khoi: tau phai vong
 daNgam(){let n=0;for(let q=0;q<900&&n<(this.bando==='eo'?7:this.bando==='bien'?6:0);q++){const x=3+(this.r()*(N-6)|0),y=3+(this.r()*(N-6)|0),i=x+y*N,j=N*N-1-i;if(this.dh[i]||this.dh[j]||this.tn[i]||this.tn[j])continue;let ok=1;for(let b=-2;b<=2&&ok;b++)for(let a=-2;a<=2;a++){const k=x+a+(y+b)*N;if(!this.trong(x+a,y+b)||!this.bien[k]||this.dh[k]){ok=0;break}}if(!ok)continue;for(const k of[i,j]){this.dh[k]=3;this.thuy[k]=1}n++}}
 luoiCua(u){return LINH[u.loai]?.tau?this.thuy:this.cp[u.phe]||this.chan}
 trong(x,y){return x>=0&&y>=0&&x<N&&y<N}
 taoMap(o){
  const r=this.r; let ok=false;
  for(let lan=0;lan<30&&!ok;lan++){
   this.chan.fill(0);this.nen.fill(0);this.tn.fill(null);this.dh.fill(0);this.nui=[];this.capO.fill(0);this.giuT=new Set();this.oV=[];this.doc.clear();this.coCap=false;
   const G1=[];for(let i=0;i<4;i++){const c=6<<i>>0;const m=[];for(let k=0;k<=Math.ceil(N/ (18>>i||2))+2;k++){m.push([]);for(let j=0;j<=Math.ceil(N/(18>>i||2))+2;j++)m[k].push(r())}G1.push([18>>i||2,m])}
   const on=(x,y,b)=>{const[g,m]=G1[b];const i=x/g|0,j=y/g|0,u=x/g-i,v=y/g-j,s=q=>q*q*(3-2*q);return(m[i][j]*(1-s(u))+m[i+1][j]*s(u))*(1-s(v))+(m[i][j+1]*(1-s(u))+m[i+1][j+1]*s(u))*s(v)};
   const A={x:13,y:N-14};
   const dat=(x,y,loai,luong)=>{for(const[a,b]of[[x,y],[N-1-x,N-1-y]])if(this.trong(a,b)){this.tn[a+b*N]={loai,x:a,y:b,luong,toi:luong,k:r()*3|0};this.chan[a+b*N]=1}};
   this.laSong=this.bando==='song'||this.bando==='eo';this.pha_=r()*6;
   const TL={dong:.105,rung:.29,luy:.105,bien:.12,song:.11,eo:.115,nui:.11}[this.bando]||.105,VV=[];for(let y=0;y<N;y+=2)for(let x=0;x<N;x+=2)if(Math.min(kc(x,y,A.x,A.y),kc(N-1-x,N-1-y,A.x,A.y))>11)VV.push(on(x,y,0)*.55+on(x,y,1)*.3+on(x,y,2)*.15);VV.sort((a,b)=>b-a);const NG=VV[Math.min(VV.length-1,VV.length*TL*1.08|0)];
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    if(x+y*N>(N*N)/2)continue; const d=Math.min(kc(x,y,A.x,A.y),kc(N-1-x,N-1-y,A.x,A.y)), g=kc(x,y,(N-1)/2,(N-1)/2); const rg=this.bando==='rung',v=on(x,y,0)*.55+on(x,y,1)*.3+on(x,y,2)*.15, w=on(N-1-x,y,0)*.7+on(N-1-x,y,1)*.3;
    if(this.bando==='bien'){const bo=Math.min(x,y,N-1-x,N-1-y),be=6.2+(on(x,y,1)-.5)*2.6+(x+y<17||x+y>2*N-19?4:0)-(d<11?1:0);if(bo<Math.max(5,be)){for(const i of[x+y*N,N*N-1-x-y*N]){this.nen[i]=1;this.chan[i]=1;this.tn[i]=null}continue}}
    if(this.laSong){const q=this.songO(x,y);if(q){for(const i of[x+y*N,N*N-1-x-y*N]){this.tn[i]=null;if(q===2){this.dh[i]=2;this.nen[i]=0;this.chan[i]=0}else{this.nen[i]=1;this.chan[i]=1}}continue}}
    if(w>(this.bando==='bien'?.80:this.laSong?.9:rg?.80:.735)&&d>13&&g>4){for(const i of[x+y*N,N*N-1-x-y*N]){this.nen[i]=1;this.chan[i]=1}continue}
    if(d>(rg?10:11.5)&&(v>NG||v>NG-.02&&r()<.3||r()<.007)&&r()<.93&&!this.chan[x+y*N])dat(x,y,'go',v>NG-.02?40:75);
   }
   const cum=(cx,cy,n,loai,luong)=>{let i=0,k=0;while(i<n&&k++<200){const x=Math.round(cx+(r()+r()-1)*2.2),y=Math.round(cy+(r()+r()-1)*2.2);if(!this.trong(x,y)||this.nen[x+y*N]||this.dh[x+y*N]||(this.tn[x+y*N]&&this.tn[x+y*N].loai!=='go'))continue;dat(x,y,loai,luong);i++}};
   const goc=r()*.8; const p=(a,d)=>[A.x+Math.cos(a)*d,A.y+Math.sin(a)*d];
   const f_=N/72;
   cum(...p(goc-1.4,8),10,'go',75);cum(...p(goc+.9,7.5),8,'go',75);
   // moi nguoi choi: bui qua 7±1 cach nha 7-16 o; vang 8 mo lien nhau cach 12-18 va 21-35; da 7 mo cach 10-18 va 20-35 (bang ban do 3 trong empires.dat)
   const CU=[],dst=(x,y)=>Math.max(Math.abs(x-A.x),Math.abs(y-A.y));
   const hop=(x,y)=>x>1&&y>1&&x<N-2&&y<N-2&&!this.nen[x+y*N]&&!this.dh[x+y*N]&&!this.chanNui(x,y)&&(!this.tn[x+y*N]||this.tn[x+y*N].loai==='go');
   const rai=(loai,luong,n,d0,d1,lien,tam)=>{for(let t=0;t<900;t++){let x,y;if(tam){x=4+r()*(N-8)|0;y=4+r()*(N-8)|0;if(dst(x,y)<d0||Math.max(Math.abs(x-(N-1-A.x)),Math.abs(y-(N-1-A.y)))<d0)continue}else{x=A.x-d1+(r()*(2*d1+1)|0);y=A.y-d1+(r()*(2*d1+1)|0);const d=dst(x,y);if(d<d0||d>d1||kc(x,y,N-1-A.x,N-1-A.y)<kc(x,y,A.x,A.y)+(d1>20?2:6))continue}
     if(!hop(x,y)||CU.some(q=>kc(q[0],q[1],x,y)<(t<500?12:7)||kc(N-1-q[0],N-1-q[1],x,y)<7))continue;
     const O=[[x,y]],co=new Set([x+y*N]);let k=0;while(O.length<n&&k++<200){let X,Y;if(lien){const q=O[r()*O.length|0],h=[[1,0],[-1,0],[0,1],[0,-1]][r()*4|0];X=q[0]+h[0];Y=q[1]+h[1];if(Math.abs(X-x)>2||Math.abs(Y-y)>2)continue}else{X=x-2+(r()*5|0);Y=y-2+(r()*5|0)}if(!hop(X,Y)||co.has(X+Y*N)||co.has(N-1-X+(N-1-Y)*N))continue;co.add(X+Y*N);O.push([X,Y])}
     if(O.length<n)continue;for(const[X,Y]of O)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)for(const z of[X+a+(Y+b)*N,N*N-1-X-a-(Y+b)*N])if(this.tn[z]?.loai==='go'){this.tn[z]=null;this.chan[z]=0}
     for(const[X,Y]of O)dat(X,Y,loai,luong);CU.push([x,y]);return true}return false};
   rai('thit',150,6+(r()*3|0),7,16,0);rai('da',250,7,10,18,1);rai('vang',400,8,12,18,1);rai('da',250,7,20,35,1);rai('vang',400,8,21,35,1);
   for(let k=0,n=Math.round((f_*f_-1)*2.5);k<n;k++){const l=['vang','thit','da'][k%3];rai(l,{vang:400,thit:150,da:250}[l],l==='thit'?7:l==='da'?7:8,40,99,l!=='thit',1)}
   for(let t=0,n=0;t<400&&n<2;t++){const a=r()*6.283,d=10+r()*4,x=Math.round(A.x+Math.cos(a)*d),y=Math.round(A.y+Math.sin(a)*d);if(!hop(x,y)||kc(x,y,N-1-A.x,N-1-A.y)<16||CU.some(q=>kc(q[0],q[1],x,y)<(t<250?5.5:4.5)))continue;CU.push([x,y]);n++;for(let k=0,c=0;k<120&&c<15;k++){const X=Math.round(x+(r()+r()-1)*2.7),Y=Math.round(y+(r()+r()-1)*2.7);if(hop(X,Y)&&!this.tn[X+Y*N]&&kc(X,Y,A.x,A.y)>7.5){dat(X,Y,'go',75);c++}}}
   const c0=this.bando==='bien'?18:8;const xoa_=(x,y,ca)=>{for(const[a,b]of[[x,y],[N-1-x,N-1-y]])if(this.trong(a,b)){const i=a+b*N,q=this.tn[i];if(q&&(ca||q.loai==='go')||this.nen[i]||this.dh[i]===2){this.tn[i]=null;this.chan[i]=0;this.nen[i]=0;this.dh[i]=0}}};
   if(this.bando==='rung'){const duong=(a,b,w,sg)=>{const n=Math.round(90*N/72),l=kc(a.x,a.y,b.x,b.y),nx=-(b.y-a.y)/l,ny=(b.x-a.x)/l,f=r()*6;for(let k=0;k<=n;k++){const u=k/n,o=Math.sin(u*Math.PI)*(sg*3+Math.sin(u*9+f)*2.2),x=a.x+(b.x-a.x)*u+nx*o,y=a.y+(b.y-a.y)*u+ny*o;for(let i=-w;i<=w;i++)for(let j=-w;j<=w;j++)if(i*i+j*j<=w*w+.5)xoa_(Math.round(x+i),Math.round(y+j))}};duong(A,{x:(N-1)/2,y:(N-1)/2},2,1);duong(A,{x:9,y:9},1,-1);duong(A,{x:N-10,y:N-10},1,1)}
   for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)xoa_(c0+1+i,c0+1+j,1);
   if(this.bando==='luy')for(let k=-12;k<=12;k++)for(const[a,b]of[[k,-12],[k,12],[-12,k],[12,k]])for(const e of[0])xoa_(A.x+a,A.y+b,1);
   for(const q of[A,{x:N-1-A.x,y:N-1-A.y}])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const i=q.x+x+(q.y+y)*N;this.tn[i]=null;this.chan[i]=0;this.nen[i]=0}
   this.taoNui(r,A,c0);
   const D=new Uint8Array(N*N),Q=[A.x+(A.y-4)*N];D[Q[0]]=1;while(Q.length){const i=Q.pop(),x=i%N,y=i/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+b;if(this.trong(u,v)&&!D[u+v*N]&&!this.chan[u+v*N]){D[u+v*N]=1;Q.push(u+v*N)}}}
   let co_=0,tong_=0;for(const t of this.tn)if(t&&t.loai==='vang'){tong_++;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.trong(t.x+a,t.y+b)&&D[t.x+a+(t.y+b)*N]){co_++;break}}ok=!!D[N-1-A.x+(N-1-A.y+4)*N]&&co_>=tong_*.6&&[...this.doc].every(([k,q])=>q.s<0||q.i<2||D[k])&&!!D[c0+1+(c0-2)*N]&&!!D[N-2-c0+(N+1-c0)*N]&&['go','vang','da','thit'].every(l=>this.tn.filter(t=>t&&t.loai===l&&kc(t.x,t.y,A.x,A.y)<(l==='go'?11.5:26)).length>=(l==='go'?6:l==='thit'?6:7)); this.noi=D;
  }
  this.goc=[{x:13,y:N-14},{x:N-14,y:13}];
  this.taoBien();const c1=this.bando==='bien'?18:8;for(const x of[c1,N-3-c1]){const b={id:this.id++,la:'choL',loai:'cho',phe:-1,x,y:x,o:3,cx:x+1.5,cy:x+1.5,mau:1,toi:1};for(let j=0;j<3;j++)for(let i=0;i<3;i++)this.chan[x+i+(x+j)*N]=1;this.choLang.push(b);this.map.set(b.id,b)}
  for(const c of this.cp)c.set(this.chan);this.taoDoi(r);this.thaThu(r,o);
  {const D=this.noi,A=this.goc[0];let n=0;for(let k=0;k<900&&n<2;k++){const x=2+r()*(N-4)|0,y=2+r()*(N-4)|0,d=kc(x,y,A.x,A.y),e=kc(x,y,N-1-A.x,N-1-A.y);if(!D[x+y*N]||this.dh[x+y*N]||this.chan[x+y*N]||!D[N-1-x+(N-1-y)*N]||this.chan[N-1-x+(N-1-y)*N]||d<17*N/72||d>31*N/72||e<d+4||kc(x,y,N/2,N/2)<5||this.dv.some(q=>kc(q.x,q.y,x,y)<13))continue;for(const[X,Y]of[[x,y],[N-1-x,N-1-y]]){const q={id:this.id++,la:'dv',phe:-1,x:X+.5,y:Y+.5,giu:0,nha:0,mau:1};this.dv.push(q);this.map.set(q.id,q)}n++}}
  for(const p of[0,1]){const g=this.goc[p],t=this.datNha('chinh',p,g.x-2,g.y-2,true);const s=p?-1:1;for(let i=0;i<3;i++)this.themLinh('dan',p,g.x-.9+i*.9,g.y+2.9);for(let i=0;i<(this.phe[p].D.them||0);i++)this.themLinh('dan',p,g.x-1.3+i*.9,g.y+3.6);
   if(this.che==='vua'){this.themLinh('vua',p,g.x+3,g.y+2);let m=1e9,q=null;for(let y=g.y-13;y<=g.y+11;y++)for(let x=g.x-13;x<=g.x+11;x++){const d=kc(x+2,y+2,g.x,g.y)+kc(x+2,y+2,N/2,N/2)*.12;if(d<m&&kc(x+2,y+2,g.x,g.y)>5.6&&this.datDuoc('dai',x,y,-2)){m=d;q=[x,y]}}if(q)this.datNha('dai',p,q[0],q[1],true)}
   if(this.bando==='luy')for(let k=-12;k<=12;k++)for(const[a,b]of[[k,-12],[k,12],[-12,k],[12,k]]){const x=g.x+a,y=g.y+b;if(!this.trong(x,y)||this.oNha[x+y*N]||this.chan[x+y*N])continue;const c=(a===12*s&&Math.abs(b)<1||b===-12*s&&Math.abs(a)<1);this.datNha(c?'cong':'tuong',p,x,y,true)}}
 }
 thaThu(r,o){const A=this.goc[0],D=this.noi,trong_=(x,y)=>this.trong(x|0,y|0)&&!this.dh[(x|0)+(y|0)*N]&&D[(x|0)+(y|0)*N]&&!this.chan[(x|0)+(y|0)*N]&&D[N-1-(x|0)+(N-1-(y|0))*N];
  const dan=(loai,n,d0,d1,xaC=0)=>{for(let k=0;k<120;k++){const a=r()*6.283,d=d0+r()*(d1-d0),x=A.x+Math.cos(a)*d,y=A.y+Math.sin(a)*d;if(!trong_(x,y)||x<2||y<2||x>N-2||y>N-2||kc(x,y,N-1-A.x,N-1-A.y)<d0||xaC&&kc(x,y,N/2,N/2)<xaC)continue;if(x+y*0>N-1-x&&loai==='soi'&&r()<.5)continue;let c=0;for(let q=0;q<40&&c<n;q++){const X=x+(r()-.5)*3,Y=y+(r()-.5)*3;if(!trong_(X,Y))continue;const a=this.themThu(loai,X,Y),b=this.themThu(loai,N-X,N-Y);c++}return}};
  dan('cuu',4,4.6,5.6);dan('cuu',2,13,17);dan('bo',2,18,25);dan('lon',1,11.5,14);dan('lon',1,13,17);dan('huou',4,14,19);const f_=N/72;dan('huou',3,24*f_,30*f_);dan('soi',2,22*f_,28*f_);dan('soi',2,27*f_,34*f_);for(let k=0;k<Math.round((f_*f_-1)*2);k++){dan('huou',4,22,N*.6);dan('soi',2,28,N*.6);if(k%2)dan('lon',1,20,N*.5)}
  let c=0;for(let q=0;q<600*(N/72)**2&&c<5*N/72;q++){const x=1+(r()*(N-2)|0),y=1+(r()*(N-2)|0),i=x+y*N,j=N*N-1-i;if(!this.nen[i]||this.tn[i]||!this.nen[j]||this.tn[j]||x+y*N>N*N/2)continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>this.trong(x+a,y+b)&&D[x+a+(y+b)*N]))continue;for(const[X,Y]of[[x,y],[N-1-x,N-1-y]])this.tn[X+Y*N]={loai:'thit',ca:1,x:X,y:Y,luong:250,toi:250,k:0};c++}
  if(this.coBien){const F=[],A0=this.goc[0];for(let q=0;q<4000*(N/72)**2&&F.length<13*(N/72)**2;q++){const x=1+(r()*(N-2)|0),y=1+(r()*(N-2)|0),i=x+y*N,j=N*N-1-i;if(this.dh[i]||this.dh[j]||this.thuy[i]||this.thuy[j]||this.tn[i]||this.tn[j]||F.some(p=>kc(p[0],p[1],x,y)<3.2||kc(N-1-p[0],N-1-p[1],x,y)<3.2)||F.length<5&&kc(x,y,A0.x,A0.y)>21)continue;F.push([x,y]);for(const[X,Y]of[[x,y],[N-1-x,N-1-y]])this.tn[X+Y*N]={loai:'thit',ca:1,x:X,y:Y,luong:250,toi:250,k:0}}}}
 themThu(loai,x,y){const L=THU[loai];const a={id:this.id++,la:'thu',loai,phe:-1,x,y,px:x,py:y,mau:L.mau,toi:L.mau,thit:L.thit,toiT:L.thit,h:this.r()*8|0,hd:'dung',hdT:0,nghi:this.r()*5,goc:{x,y},duong:null,viec:null,di:null,dich:0,ra:0,hoi:0,quet:this.r()*.5,ket:0};this.thu.push(a);this.map.set(a.id,a);return a}
 nguoiGan(x,y,tam,loc){let t=null,m=tam;const r=Math.ceil(tam/2),a=x/2|0,b=y/2|0;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const o=this.luoi.get(a+i+(b+j)*128);if(o)for(const v of o){if(v.mau<=0||loc&&!loc(v))continue;const d=kc(x,y,v.x,v.y);if(d<m){m=d;t=v}}}return t}
 thuGan(u,x,y,r,kieu){let t=null,m=r;for(const a of this.thu){if(a.thit<=0||a.kinT&&this.t-a.kinT<60)continue;const L=THU[a.loai];if(a.mau>0){if(!L.dan&&!(kieu&&kieu===a.loai&&a.loai==='huou'))continue}const d=kc(a.x,a.y,x,y)-(a.mau<=0?3:0);if(d<m){m=d;t=a}}return t}
 capThu(a,dt){this.cH=this.cp[a.phe]||this.chan;const L=THU[a.loai];a.hdT+=dt;if(a.hoi>0)a.hoi-=dt;
  if(a.mau<=0){if(a.hd!=='chet'){a.hd='chet';a.hdT=0;a.duong=null;a.di=null}if(a.thit>0)a.thit=Math.max(0,a.thit-dt*(a.loai==='lon'?.2:a.loai==='soi'?1:.25));return}
  a.quet-=dt;const di=(x,y)=>{const l=kc(a.x,a.y,x,y);if(l<.15)return true;const v=Math.min(l,L.toc*(a.so>0?1:.45)*dt),X=a.x,Y=a.y;this.buoc(a,(x-a.x)/l*v,(y-a.y)/l*v);this.quay(a,x-a.x,y-a.y);a.hd=a.so>0?'chay':'di';return kc(X,Y,a.x,a.y)<v*.3};
  if(0){if(a.quet<=0){a.quet=.5;const chu=a.phe>=0&&this.nguoiGan(a.x,a.y,4.5,u=>u.phe===a.phe);if(!chu){const u=this.nguoiGan(a.x,a.y,3.4);if(u&&u.phe!==a.phe){a.phe=u.phe;a.di=null;a.duong=null;a.goc={x:a.x,y:a.y};this.bao('duoc',a.x,a.y,{phe:u.phe,loai:a.loai})}}}
   if(a.di){const g=a.di,k=this.toiCho(a,{x0:g.x|0,y0:g.y|0,x1:g.x|0,y1:g.y|0,x:g.x,y:g.y},dt,()=>kc(a.x,a.y,g.x,g.y)<.3||a.ket>0&&kc(a.x,a.y,g.x,g.y)<2);if(k!==false){a.di=null;a.duong=null;a.goc={x:a.x,y:a.y};a.hd='dung'}return}}
  if(L.cong){let v=a.dich&&this.map.get(a.dich);if(v&&(v.mau<=0||v.o||v.la!=='linh'))v=null;const xa=kc(a.x,a.y,a.goc.x,a.goc.y);
   if(!v&&a.quet<=0){a.quet=.4;if(L.rinh&&xa<4)v=this.nguoiGan(a.x,a.y,L.rinh);if(v)this.bao('tru',a.x,a.y,{loai:a.loai})}
   if(v&&xa>L.duoi){v=null;a.ve=1;a.duong=null}
   if(a.ve){a.so=1;if(xa<1.5||di(a.goc.x,a.goc.y)){a.ve=0;a.so=0;a.goc={x:a.x,y:a.y};a.hd='dung'}a.mau=Math.min(a.toi,a.mau+dt*4);a.dich=0;return}
   if(v){a.dich=v.id;const d=kc(a.x,a.y,v.x,v.y);if(a.ra>0){a.ra-=dt;a.hd='danh';if(a.ra<=0&&d<L.tam+.6){this.danhTrung(a,v,L.cong);this.bao('chem',v.x,v.y,{loai:a.loai,x0:a.x,y0:a.y,vs:v.loai,la:'linh',id:v.id})}return}
    if(d<=L.tam){a.duong=null;this.quay(a,v.x-a.x,v.y-a.y);if(a.hoi<=0){a.hoi=L.nhip;a.ra=L.nhip*.42;a.hd='danh';a.hdT=0}else if(a.hd!=='danh'||a.hdT>L.nhip*.8)a.hd='dung';return}
    a.lai=(a.lai||0)-dt;if(a.lai<=0||!a.duong){a.lai=.35;a.duong=d<3&&this.thong(a.x,a.y,v.x,v.y)?{D:[[v.x,v.y]],toi:true,i:0}:null}const k=this.toiCho(a,{x0:v.x|0,y0:v.y|0,x1:v.x|0,y1:v.y|0,kin:1},dt,()=>false);if(a.hd==='di')a.hd='chay';if(k===null){a.dich=0;a.ve=1}return}
   if(a.dich&&a.loai==='lon')a.goc={x:a.x,y:a.y};a.dich=0}
  if((a.loai==='huou'||L.dan)&&this.capHuou(a,dt,L))return;
  if(a.so>0){a.so-=dt;if(a.muc&&di(a.muc.x,a.muc.y)){a.muc=this.chaySo(a)}if(a.so<=0){a.so=0;a.muc=null;a.goc={x:a.x,y:a.y};a.nghi=2+this.r()*3;a.hd='dung'}return}
  if(!L.dan&&!L.cong&&a.quet<=0){a.quet=.5;const u=this.nguoiGan(a.x,a.y,1.6);if(u){a.kinh=u;a.so=1.2;a.muc=this.chaySo(a)}}
  if(a.muc){if(di(a.muc.x,a.muc.y)){a.muc=null;a.hd='dung';a.nghi=3+this.r()*7}return}
  a.nghi-=dt;if(a.nghi<=0){if(a.hd==='dung'&&a.loai!=='soi'&&this.r()<(a.loai==='huou'?.85:.6)){a.hd='an';a.hdT=0;a.nghi=3+this.r()*5}else{const R=L.dan||a.loai==='huou'?1.1:2.6;a.hd='dung';const x=a.goc.x+(this.r()-.5)*2*R,y=a.goc.y+(this.r()-.5)*2*R;if(this.trong(x|0,y|0)&&!this.chan[(x|0)+(y|0)*N]&&this.thong(a.x,a.y,x,y))a.muc={x,y};a.nghi=1}}}
 // huou: di nguoc phia nguoi dung (nhieu nguoi thi cong don), gap vat can thi lach it nhat va giu mot ben
 capHuou(a,dt,L){if(a.quet<=0){a.quet=.2;const R=L.dan?a.so>0?3.3:2:a.so>0?4.4:2.7;let sx=0,sy=0;const c=a.x/2|0,b=a.y/2|0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const o=this.luoi.get(c+i+(b+j)*128);if(o)for(const u of o){if(u.mau<=0||u.la!=='linh'||L.dan&&u.viec?.t!=='di')continue;const d=kc(a.x,a.y,u.x,u.y);if(d<R&&d>.01){const w=1/(d*d);sx+=(a.x-u.x)*w;sy+=(a.y-u.y)*w}}}
   if(sx||sy)a.so=Math.max(a.so||0,.45);else if(a.so>0&&a.kinh){sx=a.x-a.kinh.x;sy=a.y-a.kinh.y}
   if(a.so>0&&(sx||sy)){const g=Math.atan2(sy,sx),k=a.ne||1;a.huong=null;for(const xa of[1.8,.8,.45]){for(const q of xa>.5?[0,.3,-.3,.6,-.6,.95,-.95,1.3,-1.3,1.7,-1.7]:[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2.1,-2.1,2.6,-2.6,3.1]){const e=g+q*k,x=a.x+Math.cos(e)*xa,y=a.y+Math.sin(e)*xa;if(this.trong(x|0,y|0)&&!this.chan[(x|0)+(y|0)*N]&&(xa<.5||this.thong(a.x,a.y,x,y))){a.huong=e;if(xa<.5){a.so=Math.max(a.so,1.1);a.quet=.9}if(q)a.ne=Math.sign(q*k);break}}if(a.huong!==null)break}}}
  if(!(a.so>0))return false;a.so-=dt;a.muc=null;if(a.huong!=null){const v=(a.kinh?L.toc:L.dan?1.3:1.5)*dt,x=Math.cos(a.huong),y=Math.sin(a.huong);this.buoc(a,x*v,y*v);this.quay(a,x,y);a.hd='chay'}else a.hd='dung';
  if(a.so<=0){a.so=0;a.kinh=null;a.huong=null;a.goc={x:a.x,y:a.y};a.nghi=2+this.r()*3;a.hd='dung'}return true}
 chaySo(a){const k=a.kinh||{x:a.x+this.r()-.5,y:a.y+this.r()-.5},g=Math.atan2(a.y-k.y,a.x-k.x);for(const q of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3]){const x=a.x+Math.cos(g+q)*4,y=a.y+Math.sin(g+q)*4;if(this.trong(x|0,y|0)&&!this.chan[(x|0)+(y|0)*N]&&this.thong(a.x,a.y,x,y))return{x,y}}return null}
 tk(p,loai){return this.nha.filter(b=>b.phe===p&&b.loai===loai)}
 themLinh(loai,phe,x,y){const L=LINH[loai];const u={id:this.id++,la:'linh',loai,phe,x,y,mau:L.mau,toi:L.mau,h:2,viec:null,sau:[],duong:null,vac:0,vacLoai:null,hoi:0,ra:0,hd:'dung',hdT:0,quet:this.r()*.4,ket:0,px:x,py:y};u.the=0;u.mau=u.toi=this.mauToi(loai,phe);u.hs=this.tocHe(loai,phe);if(loai==='tu')u.tin=1;u.nuoc=this.phe[phe].dt;if(loai==='canve'&&this.phe[phe].D.quai)u.to=1;this.linh.push(u);this.map.set(u.id,u);return u}
 cap(p,l){return this.phe[p].cn['l_'+l]||0}
 tinh(p,l){const C=CONGNGHE['l_'+l];return C&&this.cap(p,l)>=C.cap.length?TINH[l]:null}
 tinhU(u){return!!u.nuoc&&u.nuoc===this.phe[u.phe].dt&&!!this.tinh(u.phe,u.loai)}
 // ten cua quan l o bac n (0 la chua nang)
 tenBac(p,l,n,nuoc){const C=CONGNGHE['l_'+l],dt=DANTOC[nuoc]?nuoc:this.phe[p].dt,q=DANTOC[dt].quai?.[l],cuoi=C&&n>=C.cap.length;if(q)return cuoi?TENTQ[q]:QUAI[q]+(n?' '+['II','III','IV'][n-1]:'');const ve=l==='canve'&&DANTOC[dt].ve;if(!n)return ve||LINH[l].ten;return cuoi&&TENT[dt]?.[l]||C.ds[n-1]}
 mauToi(l,p){const P=this.phe[p];return l==='dan'?LINH.dan.mau+15*P.cn.ao:Math.round(LINH[l].mau*(1+.2*this.cap(p,l))*(P.D.mau?.[l]||1)*(l==='tu'?1+.5*P.cn.sungdao:1))}
 congCua(l,p){const P=this.phe[p],L=LINH[l];return L.hoa?0:l==='dan'?DANH_DAN[P.doi-1].cong:(L.cong+(L.ban===1?P.cn.ten+P.cn.hoahoc:L.may?P.cn.hoahoc*2:P.cn.can))*(1+.2*this.cap(p,l))*(P.D.cong?.[l]||1)}
 giapCua(l,p,ten){const P=this.phe[p];return LINH[l][ten?'gt':'giap']+(l==='dan'?P.cn.ao:LINH[l].may||LINH[l].hoa||LINH[l].tau?0:P.cn.giap)+(this.tinh(p,l)?.giap||0)}
 tamCua(l,p){const P=this.phe[p];if(l==='dan')return DANH_DAN[P.doi-1].tam;return LINH[l].tam+(P.doi>2&&P.D.tam?.[l]||0)+(this.tinh(p,l)?.tam||0)}
 tocHe(l,p){const P=this.phe[p],L=LINH[l];return(P.D.toc?.[l]||1)*(this.tinh(p,l)?.toc||1)*(l==='xebuon'?1+.5*P.cn.doanbuon:l==='tu'?1+.15*P.cn.sungdao:L.ngua?1+.1*P.cn.chan:L.may||L.ban||L.tau||L.hoa||l==='dan'?1:1+.1*P.cn.giaydep)}
 cam(p,l){return!!this.phe[p].D.quai&&KHONG.includes(l)}
 tenU(u){const q=DANTOC[u.nuoc]?.quai?.[u.loai];return q&&u.nuoc!==this.phe[u.phe].dt?QUAI[q]:this.tenLinh(u.loai,u.phe,u.nuoc)}
 tenLinh(l,p,nuoc){return this.tenBac(p,l,this.cap(p,l),nuoc)}
 nhaMau(l,p){const P=this.phe[p];return Math.round(NHA[l].mau*(P.D.nhaMau||1)*(1+.2*P.cn.xaydung))}
 goiCua(u){const c=this.phe[u.phe].cn,l=u.vacLoai;return GOI+(u.loai==='thuyenca'?5:l==='go'?2*c.riu:l==='vang'?3*Math.min(1,c.cuocv):l==='da'?3*c.cuocd:0)}
 giaL(p,l){const k=this.phe[p].D.giaLinh?.[l];return k?tru_(LINH[l].gia,k):LINH[l].gia}
 giaN(p,l){const k=this.phe[p].D.giaNha?.[l];return k?tru_(NHA[l].gia,k):NHA[l].gia}
 giaCN(p,k){const P=this.phe[p],q=CONGNGHE[k].cap[P.cn[k]];if(!q)return null;let g=q.gia;if(P.D.giaCN)g=tru_(g,P.D.giaCN);if(P.D.ktKhongGo&&CONGNGHE[k].kt){g={...g};delete g.go}return g}
 khai(p,l){const P=this.phe[p],c=P.cn,D=P.D.khai||{};return(TOCDO[l==='qua'?'thit':l==='cuu'?'san':l]+(l==='go'?.2*c.riu:l==='vang'?.3*Math.min(1,c.cuocv):l==='da'?.3*c.cuocd:0))*P.he*(D[l]||1)}
 ruongDay(p){return 250+75*(this.phe[p]?.cn.cay||0)}
 dieuKien(p,l){const D=NHA[l],P=this.phe[p];if((D.doi||1)>P.doi)return'Cần '+DOI[D.doi];if(D.can&&!this.nha.some(b=>b.phe===p&&b.loai===D.can&&b.tien>=1))return'Cần có '+NHA[D.can].ten;return''}
 dkDoi(p){const D=LENDOI[this.phe[p].doi+1];if(!D)return'';const co=l=>this.nha.some(b=>b.phe===p&&b.loai===l&&b.tien>=1);return D.tu.filter(co).length>1?'':D.mota}
 giaCho(p,k,mua){const P=this.phe[p],ph=P.cn.phuong?.15:.3;return Math.max(5,Math.round(P.giaC[k]*(mua?1+ph:1-ph)))}
 diem(p){const P=this.phe[p];let c=0;for(const k in P.cn)c+=P.cn[k];let q=0;for(const u of this.linh)if(u.phe===p)q++;return Math.round(P.tk.thu*.1+P.tk.giet*12+P.tk.xay*15+c*25+(P.doi-1)*150+q*4)}
 dc(i,v,phe=-1){this.chan[i]=v;this.cp[0][i]=phe===0?0:v;this.cp[1][i]=phe===1?0:v}
 datDuoc(loai,x,y,phe){const o=NHA[loai].o;if(loai==='ben')return this.datBen(x,y,phe);if(o>1&&this.coDoi){let a=9,b=-9;for(let j=0;j<=o;j++)for(let i=0;i<=o;i++){const h=this.cao[x+i+(y+j)*(N+1)]||0;if(h<a)a=h;if(h>b)b=h}if(b-a>.24)return false}for(let j=0;j<o;j++)for(let i=0;i<o;i++){const a=x+i,b=y+j;if(!this.trong(a,b)||a<1||b<1||a>=N-1||b>=N-1)return false;const k=a+b*N;if(this.dh[k])return false;const w=this.oNha[k];if(!(w&&NHA[loai].cong&&w.phe===phe&&NHA[w.loai].rao&&!NHA[w.loai].cong)&&(this.chan[k]||w||this.tn[k]))return false;if(phe===0&&!this.phe[0].thay[k])return false}
  for(const a of this.thu)if(a.mau<=0&&a.thit>0&&a.x>x-.3&&a.x<x+o+.3&&a.y>y-.3&&a.y<y+o+.3)return false;
  for(const u of this.linh)if(u.phe!==phe&&u.x>=x&&u.x<x+o&&u.y>=y&&u.y<y+o)return false;return true}
 datBen(x,y,phe){if(!this.coBien)return false;let bo=0,nc=0;for(let j=-1;j<=3;j++)for(let i=-1;i<=3;i++){const a=x+i,b=y+j,k=a+b*N,tr=i>=0&&j>=0&&i<3&&j<3;if(!this.trong(a,b)){if(tr)return false;continue}if(tr){if(!this.bien[k]||this.tn[k]||this.oNha[k])return false;if(phe===0&&!this.phe[0].thay[k])return false}else if((i<0||i>2)!==(j<0||j>2)){if(!this.chan[k])bo++;else if(!this.thuy[k])nc++}}if(bo<2||nc<2)return false;for(const u of this.linh)if(LINH[u.loai].tau&&u.x>=x-.3&&u.x<x+3.3&&u.y>=y-.3&&u.y<y+3.3)return false;return true}
 datNha(loai,phe,x,y,xong){const D=NHA[loai];const b={id:this.id++,la:'nha',loai,phe,x,y,o:D.o,cx:x+D.o/2,cy:y+D.o/2,toi:this.nhaMau(loai,phe),mau:this.nhaMau(loai,phe)*(xong?1:.08),dv:[],tien:xong?1:0,hang:[],hoi:0,hen:null,thuc:loai==='ruong'?this.ruongDay(phe):0,chu:null,thay:phe===0,trong:[]};
  for(let j=0;j<D.o;j++)for(let i=0;i<D.o;i++){const k=x+i+(y+j)*N;this.oNha[k]=b;if(!D.di)this.dc(k,2,D.cong?phe:-1);if(D.tau)this.thuy[k]=1}
  if(!D.di)for(const u of[...this.linh,...this.thu])if(u.x>x-.2&&u.x<x+D.o+.2&&u.y>y-.2&&u.y<y+D.o+.2){const x_=u.x,y_=u.y;this.dayRa(u,b);if(u.la==='linh'&&kc(x_,y_,u.x,u.y)<4){u.lui={x:u.x,y:u.y};u.x=x_;u.y=y_}}
  if(!D.di)this.ver++;this.nha.push(b);this.map.set(b.id,b);return b}
 dayRa(u,b){const C=LINH[u.loai]?.tau?this.thuy:this.chan;let t=null,m=1e9;{this.ver++;this.cH=C;const V=this.vung();let k=0;for(let y=b.y-1;y<=b.y+b.o;y++)for(let x=b.x-1;x<=b.x+b.o;x++)if(this.trong(x,y)){const q=V.m[x+y*N];if(q&&(!k||V.so[q]>V.so[k]))k=q}t=k?null:this.oGan(u.x,u.y,0,8);if(k)for(let y=b.y-1;y<=b.y+b.o;y++)for(let x=b.x-1;x<=b.x+b.o;x++)if(this.trong(x,y)&&V.m[x+y*N]===k){const d=kc(u.x,u.y,x+.5,y+.5);if(d<m){m=d;t=[x+.5,y+.5]}}if(t){u.x=t[0];u.y=t[1];u.duong=null;u.cd=null}return}for(let y=b.y-1;y<=b.y+b.o;y++)for(let x=b.x-1;x<=b.x+b.o;x++)if(this.trong(x,y)&&!C[x+y*N]){const d=kc(u.x,u.y,x+.5,y+.5);if(d<m){m=d;t=[x+.5,y+.5]}}if(t){u.x=t[0];u.y=t[1];u.duong=null}}
 du(p,g){const P=this.phe[p];return Object.keys(g).every(k=>P[k]>=g[k])}
 tra(p,g,s=1){for(const k in g)this.phe[p][k]-=g[k]*s}
 dan(p){let n=0;for(const u of this.linh)if(u.phe===p&&u.loai!=='vua')n++;for(const b of this.nha)if(b.phe===p)for(const u of b.trong)if(u.loai!=='vua')n++;return n}
 cho(p){let n=0;for(const b of this.nha)if(b.phe===p&&b.tien>=1)n+=(NHA[b.loai].dan||0)+(b.loai==='chinh'&&this.phe[p].D.choThem||0);return Math.min(TD,n)}
 dangLuyen(p){let n=0;for(const b of this.nha)if(b.phe===p)for(const h of b.hang)if(LINH[h.loai])n++;return n}
 // ---- lenh ----
 lenh(p,L){if(this.xong!==null)return 0;const U=(L.ds||[]).map(i=>this.map.get(i)).filter(u=>u&&u.la==='linh'&&u.phe===p&&u.mau>0&&!u.o);
  const giao=(u,v)=>{if(L.noi&&u.viec){u.sau.push(v);return}u.sau=[];this.nhan(u,v)};
  const C=(L.ds||[]).map(i=>this.map.get(i)).filter(a=>a&&a.la==='thu'&&a.phe===p&&a.mau>0);if(C.length){if(L.x!==undefined)C.forEach((a,i)=>{a.muc=null;a.duong=null;a.ket=0;const q=i*2.4,d=i?.35+.22*Math.sqrt(i):0;let x=L.x+Math.cos(q)*d,y=L.y+Math.sin(q)*d;if(!this.trong(x|0,y|0)||this.chan[(x|0)+(y|0)*N]){x=L.x;y=L.y}a.di={x,y}});else if(L.t==='dung')C.forEach(a=>{a.di=null;a.duong=null;a.goc={x:a.x,y:a.y}});if(!U.length&&L.t!=='xoa')return C.length}
  if(L.t==='di'||L.t==='tien'||L.t==='tuan'){const O=this.doiHinh(U,L.x,L.y,L.hinh||0),n=U.length,ql=U.filter(u=>u.loai!=='dan');const v=ql.length>1&&n>1?Math.min(...ql.map(u=>LINH[u.loai].toc)):0;const nh=n>3?{x:L.x,y:L.y}:null;for(const[u,x_,y_]of O){let x=x_,y=y_;this.cH=this.luoiCua(u);if(this.cH[(x|0)+(y|0)*N]){const q=this.oGan(x,y,this.vungU(u),12);if(q){x=q[0]+(u.id%5-2)*.12;y=q[1]+(u.id%3-1)*.2}}const w={t:L.t,x,y};if(v&&u.loai!=='dan')w.v=v;if(nh)w.nh=nh;if(L.t==='tuan'){w.a={x:u.x,y:u.y};w.b={x,y}}giao(u,w)}return n}
  if(L.t==='the'){U.forEach(u=>{if(u.loai!=='dan'){u.the=L.the;u.dich=0;u.nha0=null;if(L.the>1&&!u.viec)u.duong=null}});return}
  if(L.t==='giu'||L.t==='theo')U.forEach(u=>u.id!==L.m&&giao(u,{t:L.t,m:L.m}));
  if(L.t==='vao'){const b=this.map.get(L.m);if(!b||b.la!=='nha'||!NHA[b.loai].chua||b.phe!==p)return'Chỉ vào được Nhà chính, Tháp canh hoặc Lâu đài';U.forEach(u=>!LINH[u.loai].may&&!LINH[u.loai].tau&&!u.dv&&(b.loai==='dai'||!LINH[u.loai].ngua)&&giao(u,{t:'vao',m:L.m}))}
  if(L.t==='ra'){const b=this.map.get(L.m);if(b&&b.phe===p)this.choRa(b,false)}
  if(L.t==='chuong'){const P=this.phe[p];P.baoDong=P.baoDong?0:1;if(P.baoDong){const C=this.nha.filter(b=>b.phe===p&&b.tien>=1&&NHA[b.loai].chua).map(b=>({b,con:NHA[b.loai].chua-b.trong.length}));for(const u of this.linh){if(u.phe!==p||u.loai!=='dan')continue;let t=null,m=1e9;for(const c of C)if(c.con>0){const d=this.kcHinh(u,c.b);if(d<m){m=d;t=c}}if(!t)break;t.con--;u.cu=u.viec?.t==='vao'?u.cu:u.viec;u.sau=[];this.nhan(u,{t:'vao',m:t.b.id})}this.bao('chuong',0,0,{phe:p})}else{for(const b of this.nha)if(b.phe===p&&b.trong.length)this.choRa(b,true);for(const u of this.linh)if(u.phe===p&&u.loai==='dan'&&u.viec?.t==='vao'){const c=u.cu;u.cu=null;this.nhan(u,c||null)}}return 1}
  if(L.t==='xoa'){for(const i of L.ds){const o=this.map.get(i);if(!o||o.phe!==p)continue;if(o.la==='linh'){if(!o.o&&o.loai!=='vua'){o.mau=0;o.tu=1}}else{if(o.tien<1)this.tra(p,this.giaN(p,o.loai),-.5*(1-o.tien));this.sap(o)}}return}
  if(L.t==='nghiencuu'){const b=this.map.get(L.m),P=this.phe[p],C=CONGNGHE[L.k];if(!b||b.tien<1||b.loai!==C.o)return'';const q=C.cap[P.cn[L.k]];if(!q||C.linh&&this.cam(p,C.linh))return'';if(this.nha.some(x=>x.phe===p&&x.hang.some(h=>h.k===L.k)))return'Đang nghiên cứu';if(q.doi>P.doi)return'Cần '+DOI[q.doi];const g=this.giaCN(p,L.k);if(!this.du(p,g))return'Không đủ tài nguyên';this.tra(p,g);b.hang.push({loai:'cn',k:L.k,t:0,lau:q.lau,gia:g});return 1}
  if(L.t==='nhat'||L.t==='cat'||L.t==='buon'){const l=L.t==='buon'?'xebuon':'tu';U.forEach(u=>u.loai===l&&giao(u,L.t==='buon'?{t:'buon',k:L.m}:{t:L.t,m:L.m}))}
  if(L.t==='muaban'){if(!this.nha.some(b=>b.phe===p&&b.loai==='cho'&&b.tien>=1))return'';const P=this.phe[p],g=this.giaCho(p,L.k,L.mua);if(L.mua){if(P.vang<g)return'Không đủ tài nguyên';P.vang-=g;P[L.k]+=100;P.giaC[L.k]=Math.min(600,P.giaC[L.k]+3)}else{if(P[L.k]<100)return'Không đủ tài nguyên';P[L.k]-=100;P.vang+=g;P.giaC[L.k]=Math.max(20,P.giaC[L.k]-3)}return 1}
  if(L.t==='hang'&&this.xong===null){this.xong=1-p;this.lyDo='hang';this.bao('het',0,0,{thang:1-p});return 1}
  if(L.t==='datday'){const D=NHA[L.loai],dk=this.dieuKien(p,L.loai),g=this.giaN(p,L.loai);if(dk)return dk;const B=[];let het=0;for(const[x,y]of L.o){if(!this.datDuoc(L.loai,x,y,p))continue;if(!this.du(p,g)){het=1;break}this.tra(p,g);B.push(this.datNha(L.loai,p,x,y,false))}if(!B.length)return het?'Không đủ tài nguyên':'Không đặt được ở đây';const T_=U.filter(u=>u.loai==='dan');T_.forEach((u,i)=>giao(u,{t:'xay',m:B[Math.floor(i*B.length/T_.length)].id}));if(het)this.bao('thieuday',0,0,{phe:p});return B}
  if(L.t==='danh'||L.t==='san'){const a=this.map.get(L.m);if(a&&a.la==='thu'){U.forEach(u=>u.loai==='dan'&&a.thit>0?giao(u,{t:'san',m:L.m}):a.mau>0&&a.phe!==p&&giao(u,{t:'danh',m:L.m}))}else U.forEach(u=>giao(u,{t:'danh',m:L.m}))}
  if(L.t==='lay')U.forEach(u=>u.loai==='dan'||u.loai==='thuyenca'&&this.tn[L.k]?.ca?giao(u,{t:'lay',k:L.k}):giao(u,{t:'di',x:L.k%N+.5,y:(L.k/N|0)+.5}));
  if(L.t==='xay')U.forEach(u=>u.loai==='dan'?giao(u,{t:'xay',m:L.m}):0);
  if(L.t==='cay')U.forEach(u=>u.loai==='dan'?giao(u,{t:'cay',m:L.m}):0);
  if(L.t==='nop')U.forEach(u=>u.loai==='dan'||u.loai==='thuyenca'?giao(u,{t:'nop',m:L.m}):0);
  // ep ruong (nhu bam S o AoE 1): lam lai mat ruong, thuc an day nhu moi, khong ton go
  if(L.t==='ep'){const R=new Set();for(const i of L.ds||[]){const o=this.map.get(i);if(!o||o.phe!==p)continue;const b=o.la==='nha'?o:o.viec?.t==='cay'?this.map.get(o.viec.m):null;if(b&&b.loai==='ruong'&&b.tien>=1&&b.mau>0)R.add(b)}let q=0;const day=this.ruongDay(p);for(const b of R)if(!b.het&&b.thuc<day-1){b.thuc=day;b.nhac=0;q++;this.bao('ep',b.cx,b.cy,{phe:p})}return q}
  if(L.t==='bodo'){let q=0;U.forEach(u=>{if(u.loai!=='dan'||!(u.vac>0))return;const c=Math.floor(u.vac);if(c>0){q++;this.bao('bodo',u.x,u.y,{loai:u.vacLoai,q:c,phe:p})}u.vac=0;u.vacLoai=null;if(u.viec?.t==='nop')this.tiep(u);else if(u.viec?.kho){u.viec.kho=0;u.duong=null;u.cd=null}});return q}
  if(L.t==='dung')U.forEach(u=>{this.nhaRuong(u);u.sau=[];u.viec=null;u.cd=null;u.duong=null});
  if(L.t==='dat'){const D=NHA[L.loai];const dk=this.dieuKien(p,L.loai),gN=this.giaN(p,L.loai);if(dk)return dk;if(!this.du(p,gN))return'Không đủ tài nguyên';if(!this.datDuoc(L.loai,L.x,L.y,p))return'Không đặt được ở đây';this.tra(p,gN);const cu=D.cong&&this.oNha[L.x+L.y*N];if(cu){const n=this.sk.length;this.sap(cu);this.sk.length=n}const b=this.datNha(L.loai,p,L.x,L.y,false);U.forEach(u=>u.loai==='dan'&&giao(u,{t:'xay',m:b.id}));return b}
  if(L.t==='luyen'){const b=this.map.get(L.m);if(!b||b.phe!==p||b.tien<1)return'';const D=LINH[L.loai];const gL=this.giaL(p,L.loai);if((D.doi||1)>this.phe[p].doi)return'Cần '+DOI[D.doi];if(!(LUYEN[b.loai]||[]).includes(L.loai)||this.cam(p,L.loai))return'';if(b.hang.length>=15)return'Hàng chờ đã đầy';if(this.dan(p)+this.dangLuyen(p)>=this.cho(p))return this.cho(p)>=TD?'Đã đạt giới hạn quân':'Thiếu chỗ ở, hãy xây Nhà dân';if(!this.du(p,gL))return'Không đủ tài nguyên';this.tra(p,gL);b.hang.push({loai:L.loai,t:0,lau:D.lau,gia:gL});return 1}
  if(L.t==='lendoi'){const b=this.map.get(L.m),P=this.phe[p];const D=LENDOI[P.doi+1];if(!b||!D||P.len)return'';const dk=this.dkDoi(p);if(dk)return dk;if(!this.du(p,D.gia))return'Không đủ tài nguyên';this.tra(p,D.gia);P.len=1;b.hang.push({loai:'doi',t:0,lau:D.lau,gia:D.gia});return 1}
  if(L.t==='huy'){const b=this.map.get(L.m);if(!b||b.phe!==p)return;const h=b.hang.splice(L.i,1)[0];if(h){if(h.loai==='doi')this.phe[p].len=0;this.tra(p,h.gia||LINH[h.loai].gia,-1)}}
  if(L.t==='hen'){const b=this.map.get(L.m);if(b&&b.phe===p)b.hen={x:L.x,y:L.y,k:L.k}}
  if(L.t==='pha'){const b=this.map.get(L.m);if(b&&b.phe===p){if(b.tien<1)this.tra(p,this.giaN(p,b.loai),-.5*(1-b.tien));this.sap(b)}}
 }
 doiHinh(U,X,Y,hinh){const n=U.length;if(!n)return[];if(n===1)return[[U[0],X,Y]];const cx=U.reduce((a,u)=>a+u.x,0)/n,cy=U.reduce((a,u)=>a+u.y,0)/n,a=Math.atan2(Y-cy,X-cx),co=Math.cos(a),si=Math.sin(a);const uu={cungky:4.5,noday:5.6,vua:9,thuyenca:10,tauhoa:0,tauchien:4,kiem:0,canve:0,giao:1,ky:2,sat:2,lada:2,xe:4,cung:5,lao:5,neda:5.5,tu:6,maybang:7,xebuon:8,dan:9};const S=[...U].sort((p,q)=>uu[p.loai]-uu[q.loai]),lat=u=>-u.x*si+u.y*co;const o=[];const k=hinh===2?1.35:.78;
  const hang=(S,ln)=>{const m=S.length,c=Math.min(m,Math.max(2,Math.ceil(Math.sqrt(m)*(hinh===3?1.1:1.7)))),R=Math.ceil(m/c);for(let h=0;h<R;h++){const g=S.slice(h*c,h*c+c).sort((p,q)=>lat(p)-lat(q));g.forEach((u,i)=>o.push([u,((R-1)/2-h)*k,(i-(g.length-1)/2)*k+(hinh===2&&h%2?k/2:0)+ln]))}};
  if(hinh===1){const c=Math.ceil(Math.sqrt(n)),O=[];for(let i=0;i<n;i++){const h=i/c|0,j=i%c;O.push([((c-1)/2-h)*.78,(j-(c-1)/2)*.78])}O.sort((p,q)=>Math.max(Math.abs(q[0]),Math.abs(q[1]))-Math.max(Math.abs(p[0]),Math.abs(p[1])));S.forEach((u,i)=>o.push([u,...O[i]]))}
  else if(hinh===3&&n>3){const T=[...S].sort((p,q)=>lat(p)-lat(q)),h=n>>1,w=2.6+Math.sqrt(n)*.45;for(const[g,d]of[[T.slice(0,h),-w],[T.slice(h),w]])hang(g.sort((p,q)=>uu[p.loai]-uu[q.loai]),d)}
  else hang(S,0);const kep=v=>Math.max(.5,Math.min(N-.5,v));return o.map(([u,x,y])=>[u,kep(X+x*co-y*si),kep(Y+x*si+y*co)])}
 choRa(b,lam){for(const u of b.trong.splice(0)){u.o=0;u.x=b.cx;u.y=b.cy+b.o/2+.6;this.dayRa(u,b);u.x+=this.r()*.3-.15;u.y+=this.r()*.3-.15;u.px=u.x;u.py=u.y;u.viec=null;u.duong=null;u.hd='dung';this.linh.push(u);if(lam&&u.cu){const c=u.cu;u.cu=null;this.nhan(u,c)}}}
 bao(t,x,y,o){if(this.sk.length<400)this.sk.push({t,x,y,...o})}
 nhaRuong(u){if(u.viec?.t==='cay'){const b=this.map.get(u.viec.m);if(b&&b.chu===u.id)b.chu=null}}
 nhan(u,v){u.cd=null;u.chat=0;u.ra=0;u.hT=-9;u.chT=0;if(v&&v.t==='lay'&&v.g===undefined)v.g=v.k;if(v&&v.t==='san'&&!v.gx){v.gx=u.x;v.gy=u.y;const a_=this.map.get(v.m);if(a_){v.gx=a_.x;v.gy=a_.y}}this.nhaRuong(u);u.viec=v;u.duong=null;u.ket=0;u.cho=0;if(v?.t==='cay'){const b=this.map.get(v.m);if(b&&(!b.chu||!this.map.get(b.chu)||b.chu===u.id))b.chu=u.id;else if(b){const k=this.nha.find(q=>q.phe===u.phe&&q.loai==='ruong'&&q.tien>=1&&(!q.chu||!this.map.get(q.chu))&&kc(q.cx,q.cy,b.cx,b.cy)<12);if(k){u.viec={t:'cay',m:k.id};k.chu=u.id}else u.viec=null}}}
 tu_(p){return this.may.some(m=>m.p===p)}
 // cho dung rieng: moi dan giu mot diem quanh cho lam, khong ai dung trung ai
 vongQuanh(x,y,r,n){const P=[];for(let i=0;i<n;i++)P.push([x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*r]);return P}
 vienNha(b){const P=[],n=Math.round((b.o+.8)/.3);for(let i=0;i<n;i++){const q=-.4+(b.o+.8)*(i+.5)/n;P.push([b.x+q,b.y-.42],[b.x+q,b.y+b.o+.42],[b.x-.42,b.y+q],[b.x+b.o+.42,b.y+q])}return P}
 choDung(u,k,P,thu){const C=this.luoiCua(u),J=[];if(u.cd&&u.cd.k===k){if(!C[(u.cd.x|0)+(u.cd.y|0)*N])return u.cd;u.cd=null;u.duong=null}this.cH=C;const VG=this.vung(),kU=this.vungU(u),nho_=VG.so[kU]<=14;for(const w of this.linh)if(w!==u&&w.cd&&w.viec&&w.mau>0)J.push(w.cd);let t=null,m=1e9;for(const[x,y]of P){if(!this.trong(x|0,y|0)||x<0||y<0||C[(x|0)+(y|0)*N]||kU&&!nho_&&VG.m[(x|0)+(y|0)*N]!==kU)continue;if(u.cdX&&u.cdX[k+x.toFixed(1)+y.toFixed(1)]>this.t)continue;const d=kc(u.x,u.y,x,y);if(d>=m)continue;let ok=true;for(const c of J)if(kc(c.x,c.y,x,y)<(u.chat?.3:.58)){ok=false;break}if(ok){m=d;t={k,x,y}}}if(thu)return t;if(t)u.duong=null;u.cd=t;return t}
 // di toi cho dung: true da toi, false dang di, null khong toi duoc
 denCho(u,s,dt){const xa=()=>kc(u.x,u.y,s.x,s.y);if(u.cdT===s&&xa()<=u.cdD+.03)return true;const k=this.toiCho(u,{x0:s.x|0,y0:s.y|0,x1:s.x|0,y1:s.y|0,x:s.x,y:s.y},dt,()=>xa()<.12||u.ket>1&&xa()<.26);if(k){u.cdT=s;u.cdD=Math.max(.12,xa());return true}if(k===null){(u.cdX=u.cdX||{})[s.k+s.x.toFixed(1)+s.y.toFixed(1)]=this.t+20;u.cd=null;return null}return false}
 // o tai nguyen cung loai gan nhat con cho dung
 tnCho(l,x,y,r,u,tru){const L=[];for(let j=Math.max(0,Math.ceil(y-r));j<=Math.min(N-1,y+r);j++)for(let i=Math.max(0,Math.ceil(x-r));i<=Math.min(N-1,x+r);i++){const k=i+j*N,q=this.tn[k];if(!q||q.loai!==l||k===tru||q.kinT&&this.t-q.kinT<30||kc(i,j,x,y)>r)continue;L.push([kc(i+.5,j+.5,u.x,u.y),k,q])}L.sort((a,b)=>a[0]-b[0]);for(const[,k,q]of L)if(this.choDung(u,'t'+k,this.vongQuanh(q.x+.5,q.y+.5,.98,16),1))return q;return null}
 het(u,l){this.tiep(u);if(!u.viec){u.hd='dung';this.bao('hetdo',u.x,u.y,{phe:u.phe,loai:l})}}
 tiep(u){this.nhaRuong(u);u.cd=null;u.duong=null;u.viec=null;if(u.sau.length)this.nhan(u,u.sau.shift())}
 // ---- tim duong: A* tren luoi, dich la o hoac hinh chu nhat ----
 // truong khoang cach tu dich, dung chung cho ca doi
 layTruong(R,key){key+=this.cH===this.thuy?'t':this.cH===this.cp[0]?'a':this.cH===this.cp[1]?'b':'c';const c=this.truong.get(key);if(c&&c.ver===this.ver&&this.t-c.t<8)return c.g;this.nut-=2600;const C=this.cH,g=new Float32Array(N*N).fill(1e9),B=[];const th=(i,f)=>{const k=f*5|0;while(B.length<=k)B.push([]);B[k].push(i)};const e=R.kin?1:0;
  for(let y=Math.max(0,R.y0-e);y<=Math.min(N-1,R.y1+e);y++)for(let x=Math.max(0,R.x0-e);x<=Math.min(N-1,R.x1+e);x++){const i=x+y*N;if(!C[i]){g[i]=0;th(i,0)}}
  for(let k=0;k<B.length;k++){const L=B[k];for(let z=0;z<L.length;z++){const i=L[z],gi=g[i];if((gi*5|0)<k)continue;const x=i%N,y=i/N|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const X=x+a,Y=y+b;if(X<0||Y<0||X>=N||Y>=N)continue;const j=X+Y*N;if(C[j]||a&&b&&(C[X+y*N]||C[x+Y*N]))continue;const q=gi+(a&&b?1.414:1);if(q<g[j]-1e-4){g[j]=q;th(j,q)}}}}
  this.truong.set(key,{g,ver:this.ver,t:this.t});if(this.truong.size>40)this.truong.delete(this.truong.keys().next().value);return g}
 theoTruong(u,g,dung){let x=Math.max(0,Math.min(N-1,u.x|0)),y=Math.max(0,Math.min(N-1,u.y|0));if(g[x+y*N]>1e8)return null;const O=[[x+.5,y+.5]];let k=0;while(g[x+y*N]>dung&&k++<N*6){let m=g[x+y*N],bx=-1,by=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const X=x+a,Y=y+b;if(!a&&!b||X<0||Y<0||X>=N||Y>=N)continue;if(a&&b&&(this.cH[X+y*N]||this.cH[x+Y*N]))continue;const q=g[X+Y*N]+(a&&b?.414:0);if(q<m-1e-4){m=q;bx=X;by=Y}}if(bx<0)break;x=bx;y=by;O.push([x+.5,y+.5])}return O}
 gon(u,O){const D=[];let a=0;while(a<O.length-1){let b=Math.min(O.length-1,a+16);while(b>a+1&&!this.thong(a?O[a][0]:u.x,a?O[a][1]:u.y,O[b][0],O[b][1]))b--;D.push(O[b]);a=b}return D}
 tim(u,R){
  {const V=this.vung(),k=this.vungU(u);if(k){let co=0,khac=0;const e=R.kin?1:0;for(let y=Math.max(0,R.y0-e);y<=Math.min(N-1,R.y1+e)&&!co;y++)for(let x=Math.max(0,R.x0-e);x<=Math.min(N-1,R.x1+e);x++){const q=V.m[x+y*N];if(q===k){co=1;break}if(q&&(!khac||V.so[q]>V.so[khac]))khac=q}
   if(!co){const l=this.lach(u,khac);if(l)return l;const cx=R.x??(R.x0+R.x1+1)/2,cy=R.y??(R.y0+R.y1+1)/2,t=this.oGan(cx,cy,k);if(t){if(kc(u.x,u.y,t[0],t[1])<.7)return{D:[],toi:false,i:0};const r=this.tim(u,{x0:t[0]|0,y0:t[1]|0,x1:t[0]|0,y1:t[1]|0,x:t[0],y:t[1]});r.toi=false;return r}}}}
  if(!R.kin&&R.x!==undefined&&!this.cH[(R.x|0)+(R.y|0)*N]&&this.thong(u.x,u.y,R.x,R.y)){this.nut-=20;return{D:[[R.x,R.y]],toi:true,i:0}}
  const nh=u.viec?.nh;if(nh&&!R.kin&&kc(u.x,u.y,nh.x,nh.y)>7){let x=nh.x|0,y=nh.y|0;const g=this.layTruong({x0:x-1,y0:y-1,x1:x+1,y1:y+1},'n'+x+','+y);const O=this.theoTruong(u,g,3.5);this.nut-=60;if(O&&O.length>2)return{D:this.gon(u,O),toi:true,tam:true,i:0}}
  if(R.kin){const key='k'+R.x0+','+R.y0+','+R.x1,h=this.hoiTr.get(key);if(h&&this.t-h.t<1.5){h.n++;h.t=this.t}else this.hoiTr.set(key,{n:1,t:this.t});if(this.hoiTr.size>300)this.hoiTr.clear();if(h&&h.n>2&&this.t-h.t<1.5){const g=this.layTruong(R,key),O=this.theoTruong(u,g,0);this.nut-=60;if(O)return{D:this.gon(u,O),toi:true,i:0}}}
  return this.timA(u,R)}
 timA(u,R){ // R:{x0,y0,x1,y1} o dich; cham canh la toi
  const sx=Math.max(0,Math.min(N-1,u.x|0)),sy=Math.max(0,Math.min(N-1,u.y|0)),C=this.cH;const H=Tran.H?.g.length===N*N?Tran.H:(Tran.H={g:new Float32Array(N*N),p:new Int32Array(N*N),c:new Uint32Array(N*N),d:new Uint32Array(N*N),k:0});H.k++;const{g,p,c,d}=H,K=H.k;
  const h=(x,y)=>{const a=Math.max(R.x0-x,0,x-R.x1),b=Math.max(R.y0-y,0,y-R.y1);return Math.max(a,b)+.414*Math.min(a,b)};
  const hp=[],hv=[];const day=(i,f)=>{let a=hp.length;hp.push(i);hv.push(f);while(a){const b=(a-1)>>1;if(hv[b]<=f)break;hp[a]=hp[b];hv[a]=hv[b];a=b}hp[a]=i;hv[a]=f};
  const lay=()=>{const r=hp[0],i=hp.pop(),f=hv.pop(),n=hp.length;if(n){let a=0;for(;;){let b=2*a+1;if(b>=n)break;if(b+1<n&&hv[b+1]<hv[b])b++;if(hv[b]>=f)break;hp[a]=hp[b];hv[a]=hv[b];a=b}hp[a]=i;hv[a]=f}return r};
  const s=sx+sy*N;g[s]=0;p[s]=-1;c[s]=K;day(s,h(sx,sy));let tot=s,th=h(sx,sy),dem=0,dich=-1;const kin=R.kin;
  while(hp.length&&dem++<4200*(N/72)**2){const i=lay();if(d[i]===K)continue;d[i]=K;const x=i%N,y=i/N|0,hh=h(x,y);if(hh<th){th=hh;tot=i}if(kin?hh<1.5:hh===0){dich=i;break}
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const X=x+a,Y=y+b;if(X<0||Y<0||X>=N||Y>=N)continue;const j=X+Y*N;if(C[j]||d[j]===K)continue;if(a&&b&&(C[x+a+y*N]||C[x+(y+b)*N]))continue;const q=g[i]+(a&&b?1.414:1);if(c[j]!==K||q<g[j]){c[j]=K;g[j]=q;p[j]=i;day(j,q+h(X,Y))}}}
  const toi=dich>=0;let i=toi?dich:tot;const O=[];while(i>=0){O.push([i%N+.5,(i/N|0)+.5]);i=p[i]}O.reverse();
  this.nut-=dem;const D=this.gon(u,O);
  return{D,toi,i:0}}
 thong(x0,y0,x1,y1){const L=kc(x0,y0,x1,y1),n=Math.ceil(L/.22),nx=-(y1-y0)/(L||1)*.26,ny=(x1-x0)/(L||1)*.26;for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;if(this.cH[(x+nx|0)+(y+ny|0)*N]||this.cH[(x-nx|0)+(y-ny|0)*N])return false}return true}
 // o nao noi voi o nao tren luoi dang dung; cu 1 giay hoac khi co nha moi thi tinh lai
 vung(){const C=this.cH,W=this.vg||(this.vg=new Map());let q=W.get(C);if(q&&q.ver===this.ver&&this.t-q.t<1&&q.m.length===N*N)return q;const m=q&&q.m.length===N*N?q.m:new Int32Array(N*N),Q=q?.Q&&q.Q.length===N*N?q.Q:new Int32Array(N*N),so=[0];m.fill(0);let n=0;
  for(let i=0;i<N*N;i++){if(C[i]||m[i])continue;n++;let a=0,b=0;Q[b++]=i;m[i]=n;while(a<b){const k=Q[a++],x=k%N;if(x&&!C[k-1]&&!m[k-1]){m[k-1]=n;Q[b++]=k-1}if(x<N-1&&!C[k+1]&&!m[k+1]){m[k+1]=n;Q[b++]=k+1}if(k>=N&&!C[k-N]&&!m[k-N]){m[k-N]=n;Q[b++]=k-N}if(k<N*N-N&&!C[k+N]&&!m[k+N]){m[k+N]=n;Q[b++]=k+N}}so.push(b)}
  q={m,Q,so,ver:this.ver,t:this.t};W.set(C,q);return q}
 // vung cua quan; dang lot trong o bi chan thi lay vung lon nhat sat ben
 vungU(u){const V=this.vung(),x=Math.max(0,Math.min(N-1,u.x|0)),y=Math.max(0,Math.min(N-1,u.y|0));let k=V.m[x+y*N];if(k)return k;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(this.trong(x+i,y+j)){const q=V.m[x+i+(y+j)*N];if(q&&(!k||V.so[q]>V.so[k]))k=q}return k}
 // o trong gan (x,y) nhat, thuoc vung k (0: vung nao cung duoc)
 oGan(x,y,k,r=14){const V=this.vung();let t=null,m=1e9;for(let h=0;h<=r&&h<=m+1;h++)for(let j=-h;j<=h;j++)for(let i=-h;i<=h;i+=Math.abs(j)===h||!h?1:2*h){const a=(x|0)+i,b=(y|0)+j;if(!this.trong(a,b))continue;const q=V.m[a+b*N];if(!q||k&&q!==k)continue;const d=kc(x,y,a+.5,b+.5);if(d<m){m=d;t=[a+.5,b+.5]}}return t}
 // bi nha minh hoac cay vay kin trong mot hoc nho: cho lach ra ngoai (khong lach qua tuong hay nha dich)
 lach(u,den){const V=this.vung(),k=this.vungU(u);if(!k||V.so[k]>14||!den||den===k||V.so[den]<=V.so[k])return null;const t=this.oGan(u.x,u.y,den,6);if(!t)return null;const n=Math.ceil(kc(u.x,u.y,t[0],t[1])/.2);for(let i=0;i<=n;i++){const x=u.x+(t[0]-u.x)*i/n|0,y=u.y+(t[1]-u.y)*i/n|0,j=x+y*N,b=this.oNha[j];if(!this.cH[j])continue;if(b?b.phe!==u.phe||NHA[b.loai].rao:this.tn[j]?.loai!=='go')return null}return{D:[t],toi:true,tam:true,xuyen:1,i:0}}
 kcHinh(u,b){return Math.hypot(Math.max(b.x-u.x,0,u.x-b.x-b.o),Math.max(b.y-u.y,0,u.y-b.y-b.o))}
 toiCho(u,R,dt,xong){ // tra ve true khi da toi; R o dich
  if(u.mo>0&&!xong()){u.mo=Math.max(0,u.mo-dt/2.2);if(u.hd!=='mo'){u.hd='mo';u.hdT=0}return false}
  if(xong()){u.duong=null;return true}
  if(!u.duong){if(this.nut<=0)return false;u.duong=this.tim(u,R);if(!u.duong.D.length){if(!u.duong.toi||R.kin||R.x===undefined){const t=u.duong.toi;u.duong=null;return t?(R.kin?true:false):null}u.duong.D.push([R.x,R.y])}}
  const D=u.duong;let p=D.D[D.i];if(!p){const t=D.toi;u.duong=null;if(D.tam)return false;return t?(R.kin?true:xong()):null}
  if((this.coDoi||this.coCap)&&!LINH[u.loai]?.tau){const l=kc(u.x,u.y,p[0],p[1])||1,h=this.doCao(u.x+(p[0]-u.x)/l*.6,u.y+(p[1]-u.y)/l*.6)-this.doCao(u.x,u.y);if(h>.06)dt*=.86}const cuoi=!D.tam&&D.i===D.D.length-1&&!R.kin&&R.x!==undefined&&D.toi;const tx=cuoi?R.x:p[0],ty=cuoi?R.y:p[1];const L=kc(u.x,u.y,tx,ty),w=u.viec,v=(w&&w.v&&!u.dich?Math.min(w.v*1.03,TOC(u)):TOC(u))*(u.loai==='dan'?1+7/11*this.phe[u.phe].cn.day:1)*dt*(cuoi&&L<.3?Math.max(.55,L/.3):1)*this.da(u);
  if(L<Math.max(v,.12)||(!cuoi&&L<.35&&D.i<D.D.length-1)){D.i++;return false}
  const dx=(tx-u.x)/L*v,dy=(ty-u.y)/L*v;if(D.xuyen){u.x+=dx;u.y+=dy}else{const x_=u.x,y_=u.y;this.buoc(u,dx,dy);if(Math.abs(u.x-x_)+Math.abs(u.y-y_)<v*.2){u.nghen=(u.nghen||0)+dt;if(u.nghen>.2){u.nghen=0;u.ket++;u.duong=null;const X=(u.x|0)+.5-u.x,Y=(u.y|0)+.5-u.y;this.buoc(u,X*.3,Y*.3);if(u.ket>5){u.ket=0;return null}return false}}else u.nghen=0}this.quay(u,tx-u.x,ty-u.y);u.hd='di';
  u.do_=(u.do_||0)+dt;if(u.do_>.7){const m=kc(u.x,u.y,u.lx??-9,u.ly??-9);u.lx=u.x;u.ly=u.y;u.do_=0;if(m<(u.viec?.v||TOC(u))*.7*.25){u.ket++;u.duong=null;if(u.ket>5){u.ket=0;return null}}else if(u.ket&&m>(u.viec?.v||TOC(u))*.7*.6)u.ket--}
  return false}
 buoc(u,dx,dy){const C=this.cH,k=(x,y)=>x>0&&y>0&&x<N&&y<N&&!C[(x|0)+(y|0)*N];if(C[(u.x|0)+(u.y|0)*N]){u.x+=dx;u.y+=dy;return}if(k(u.x+dx,u.y+dy)){u.x+=dx;u.y+=dy}else{const v=Math.hypot(dx,dy)*.8,a=dx?Math.sign(dx)*Math.max(Math.abs(dx),Math.min(v,Math.abs(dy))):0,b=dy?Math.sign(dy)*Math.max(Math.abs(dy),Math.min(v,Math.abs(dx))):0;if(k(u.x+dx,u.y)&&Math.abs(dx)>.0005)u.x+=k(u.x+a,u.y)?a:dx;else if(k(u.x,u.y+dy)&&Math.abs(dy)>.0005)u.y+=k(u.x,u.y+b)?b:dy}}
 da(u){u.daN=this.t-(u.daT??-9)<.12?Math.min(1,u.daN+.2):.5;u.daT=this.t;return u.daN} // lay da khi cat buoc, ham lai khi toi noi
 quay(u,dx,dy){const sx=(dx-dy),sy=(dx+dy)*.5;if(!sx&&!sy)return;const g=Math.atan2(sy,sx)/(Math.PI/4);let d=((g-u.h)%8+12)%8-4;if(Math.abs(d)>.68&&this.t-(u.hT??-9)>.16){u.h=(Math.round(g)+8)%8;u.hT=this.t}} // 0 phai,1 phai-xuong,2 xuong...
 // ---- vong lap ----
 buocMot(dt){
  if(this.xong!==null)return; this.t+=dt; this.nut=9000;
  const L=this.luoi;L.clear();for(const u of this.linh){const k=(u.x/2|0)+(u.y/2|0)*128;let a=L.get(k);if(!a)L.set(k,a=[]);a.push(u)}
  for(const u of this.linh)if(u.mau>0)this.capLinh(u,dt);
  for(const a of this.thu)this.capThu(a,dt);this.cH=this.chan;{const A=this.thu.filter(a=>a.mau>0).sort((a,b)=>a.x-b.x);for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j],dx=a.x-b.x,dy=a.y-b.y;if(dx<-.7)break;if(dx>.6||dx<-.6||dy>.6||dy<-.6)continue;const d=Math.hypot(dx,dy)||.01;if(d<.6){const q=Math.min(.6-d,.05)*.5/d;this.buoc(a,dx*q,dy*q);this.buoc(b,-dx*q,-dy*q)}}}}
  {let c=0;for(const a of this.thu)if(a.mau<=0&&a.thit<=0&&(a.toiT||a.hdT>14)){a.bo_=1;c=1;this.map.delete(a.id);if(a.toiT)this.bao('canthu',a.x,a.y,{loai:a.loai})}if(c)this.thu=this.thu.filter(a=>!a.bo_)}
  this.tach(dt); for(const b of this.nha)if(b.mau>0)this.capNha(b,dt); this.capTen(dt);
  this.linh=this.linh.filter(u=>{if(u.mau>0)return!u.o;this.nhaRuong(u);this.map.delete(u.id);if(u.dv){const q=this.map.get(u.dv);if(q){q.giu=0;q.x=u.x;q.y=u.y}}this.phe[u.phe].tk.mat++;if(!u.tu)this.phe[1-u.phe].tk.giet++;this.bao('chet',u.x,u.y,{loai:u.loai,phe:u.phe,h:u.h,id:u.id,nuoc:u.nuoc,p2:u.p2,q:quaiU(u)});return false});
  this.nha=this.nha.filter(b=>b.mau>0||(this.sap(b),false));
  this.nhinT=(this.nhinT||0)-dt;if(this.nhinT<=0){this.nhinT=.25;this.capNhatNhin();this.xetThang()}
  for(const m of this.may)m.chay(dt);
 }
 sap(b){if(b.da)return;b.da=1;if(b.mau<=0&&b.loai!=='ruong'&&this.t-(b.bi??-99)<6)this.phe[1-b.phe].tk.pha++;b.mau=0;this.ver++;b.dv.forEach((i,k)=>{const q=this.map.get(i);if(q){q.nha=0;q.x=b.cx+Math.cos(k*2.1)*1.1;q.y=b.cy+Math.sin(k*2.1)*1.1}});if(b.trong.length)this.choRa(b,false);const D=NHA[b.loai];for(let j=0;j<b.o;j++)for(let i=0;i<b.o;i++){const k=b.x+i+(b.y+j)*N;this.oNha[k]=null;if(!D.di)this.dc(k,this.nen[k]?1:0)}if(D.tau)this.taoBien();if(D.tau)for(const q of this.nha)if(q!==b&&!q.da&&NHA[q.loai].tau)for(let j=0;j<3;j++)for(let i=0;i<3;i++)this.thuy[q.x+i+(q.y+j)*N]=1;for(const h of b.hang)if(h.loai==='doi')this.phe[b.phe].len=0;for(const a of this.ten)if(a.a===b)a.a={la:'nha',loai:b.loai,phe:b.phe,x:b.cx,y:b.cy,mau:0};this.map.delete(b.id);this.bao('sap',b.cx,b.cy,{o:b.o,loai:b.loai,phe:b.phe,tien:b.tien})}
 xetThang(){const het=(p,ly)=>{this.xong=1-p;this.lyDo=ly;this.bao('het',0,0,{thang:1-p})};
  for(const p of[0,1]){const c=this.nha.some(b=>b.phe===p&&b.loai==='chinh'&&b.tien>=1);if(this.che==='nhanh'){if(!c){het(p,'chinh');return}continue}if(this.che==='vua'){if(!this.linh.some(u=>u.phe===p&&u.loai==='vua'&&u.mau>0)&&!this.nha.some(b=>b.phe===p&&b.trong.some(u=>u.loai==='vua'))){het(p,'vua');return}continue}
   if(!this.nha.some(b=>b.phe===p&&LUYEN[b.loai]&&b.loai!=='ben')&&!this.linh.some(u=>u.phe===p&&!LINH[u.loai].hoa&&!LINH[u.loai].tau)){het(p,'chinhphuc');return}
   if(this.may.some(m=>m.p===p)&&!c){let d=0,q=0;for(const u of this.linh)if(u.phe===p)u.loai==='dan'?d++:q++;const P=this.phe[p];P.yeu=(P.yeu||0)+.25;if(P.yeu>12&&(d<3||q<4)||P.yeu>110){het(p,'hang');return}}else this.phe[p].yeu=0}
  if(this.che==='nhanh'||this.che==='vua')return;let ai=null;const kq=this.nha.find(b=>b.loai==='kyquan'&&b.tien>=1);if(kq)ai={loai:'kyquan',phe:kq.phe};else if(this.dv.length){const o=this.dv.map(q=>q.nha?this.map.get(q.nha)?.phe:-1);if(o[0]>=0&&o.every(x=>x===o[0]))ai={loai:'dv',phe:o[0]}}
  const D=this.dem;if(!ai){if(D){this.dem=null;this.bao('demhuy',0,0,D)}}else if(!D||D.loai!==ai.loai||D.phe!==ai.phe){this.dem={...ai,con:THANG};this.bao('demthang',0,0,this.dem)}else{D.con-=.25;if(D.con<=0)het(1-D.phe,D.loai)}}
 tach(dt){for(const u of this.linh){if(u.lui)continue;this.cH=this.luoiCua(u);const lam=u.hd!=='di'&&u.hd!=='dung';if(lam&&u.loai==='dan')continue;let fx=0,fy=0;const a=u.x/2|0,b=u.y/2|0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const o=this.luoi.get(a+i+(b+j)*128);if(!o)continue;for(const v of o){if(v===u||v.mau<=0)continue;let dx=u.x-v.x,dy=u.y-v.y;const A_=LINH[u.loai],B_=LINH[v.loai],m=A_.tau||B_.tau?1.35:A_.may||B_.may?.98:u.to&&v.to?1.5:u.to||v.to?1.05:(A_.ngua||B_.ngua)?.66:u.loai==='dan'&&v.loai==='dan'?.52:.54;let d=Math.hypot(dx,dy);if(d>=m)continue;if(d<.01){dx=(u.id%7-3)*.01+.005;dy=(u.id%5-2)*.01+.005;d=.02}const q=(m-d)/d*(v.phe===u.phe&&v.hd==='danh'?.7:.5);fx+=dx*q;fy+=dy*q}}
   const f=Math.hypot(fx,fy);if(f>0){if(u.duong?.xuyen)continue;const di=u.hd==='di'&&u.viec;const m=Math.min(f*6,di?TOC(u)*(u.ket?.12:.42):2.2)*dt/f;this.buoc(u,fx*m,fy*m)}}}
 gan(u,tam,loc){let t=null,m=tam;const r=Math.ceil(tam/2),a=u.x/2|0,b=u.y/2|0,cn=u.loai&&LINH[u.loai]?.chiNha;if(cn)loc=true;else for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const o=this.luoi.get(a+i+(b+j)*128);if(o)for(const v of o){if(v.phe===u.phe||v.mau<=0)continue;let d=kc(u.x,u.y,v.x,v.y);if(d>tam)continue;if(u.loai&&!LINH[u.loai].ban&&!!LINH[v.loai].tau!==!!LINH[u.loai].tau&&d>LINH[u.loai].tam+.2)continue;if(v.loai==='dan')d+=2;if(d<m||!t){m=d;t=v}}}
  if(!t&&loc){for(const v of this.nha){if(v.phe===u.phe||v.mau<=0||v.loai==='ruong'||NHA[v.loai].rao)continue;let d=this.kcHinh(u,v);if(LINH[u.loai]?.tau&&!LINH[u.loai].ban&&d>LINH[u.loai].tam+.3)continue;if(d<tam&&(d<m||!t)){m=d;t=v}}}
  if(!t&&u.loai&&!cn)for(const v of this.thu)if(v.loai==='soi'&&v.mau>0){const d=kc(u.x,u.y,v.x,v.y);if(d<Math.min(tam,4.5)&&(!t||d<m)){m=d;t=v}}return t}
 danhTrung(a,v,cong,L){if(!v||v.mau<=0)return;if(v.la==='thu'){v.mau-=Math.max(1,cong);v.bi=this.t;v.kinh={x:a.cx??a.x,y:a.cy??a.y};if(v.mau<=0){v.mau=0;if(a.loai!=='dan')v.thit=v.toiT=0;this.bao('chetthu',v.x,v.y,{loai:v.loai})}else if(THU[v.loai].cong){if(a.la==='linh'&&!v.dich)v.dich=a.id;v.ve=0;if(!v.keu){v.keu=1;this.bao('tru',v.x,v.y,{loai:v.loai})}}else{v.so=2.4;v.di=null;v.muc=this.chaySo(v);this.bao('so',v.x,v.y,{loai:v.loai})}return}let c=cong;if(L?.khac&&L.khac[v.loai])c*=L.khac[v.loai]*(a.loai==='giao'&&LINH[v.loai]?.ngua&&this.tinh(a.phe,'giao')?1.3:1);if(v.la==='nha')c*=(L?.ban===1?(L.nhaHe||.32):a.loai==='ky'?.9:LINH[a.loai]?.nhaHe||1)*1.35;else c-=this.giapCua(v.loai,v.phe,a.la==='nha'||L?.ban===1);{const q=this.cheo(a,v);if(q)c*=q>0?1.25:.75}if(a.phe===v.phe){v.mau-=Math.max(1,c*.5);v.bi=this.t;return}c=Math.max(1,c);v.mau-=c;v.bi=this.t;this.baoDanh(v,a);if(a.la==='thu'){if(v.mau<=0)v.tu=1;else if(v.loai!=='dan'){if(v.the!==3&&(!v.viec||v.viec.t==='tien'))v.thu=a.id}else if(v.viec?.t!=='danh'&&v.viec?.t!=='san'&&v.viec?.t!=='di'&&v.viec?.t!=='vao'){if(v.viec)v.sau.unshift(v.viec);v.viec={t:'danh',m:a.id};v.duong=null;v.ra=0}return}const P=this.phe[v.phe];if(v.loai==='vua'&&this.t-(P.vuaT||-99)>8){P.vuaT=this.t;this.bao('vuabi',v.x,v.y,{phe:v.phe})}P.boi={x:a.cx??a.x,y:a.cy??a.y,t:this.t,vx:v.cx??v.x,vy:v.cy??v.y};
  if(v.la==='linh'&&a.la&&v.loai!=='dan'&&v.the!==3&&(!v.viec||v.viec.t==='tien')&&a.mau>0&&a.id)v.thu=a.id;else if(v.la==='linh'&&v.loai==='dan'&&!v.viec&&a.id)v.viec={t:'danh',m:a.id}}
 // bao bi danh: cach nhau 9 giay; som hon neu o cho khac han, hoac dich toi ngay sau khi thu can
 baoDanh(v,a){const P=this.phe[v.phe],x=v.x+(v.o||0)/2,y=v.y+(v.o||0)/2,thu=a.la==='thu'?a.loai:0,B=P.baoB,q=B?this.t-B.t:99;if(q>9||q>3&&(kc(x,y,B.x,B.y)>14||B.thu&&!thu)){P.baoB={t:this.t,x,y,thu};this.bao('bidanh',x,y,{phe:v.phe,thu})}}
 danh(u,v,dt){ // tan cong muc tieu; tra ve false neu muc tieu mat
  const L=u.loai==='dan'?DANH_DAN[this.phe[u.phe].doi-1]:LINH[u.loai];u.xa=1;if(!v||v.mau<=0||v.phe===u.phe||L.hoa||(L.chiNha&&v.la!=='nha'))return false;const d=v.la==='nha'?this.kcHinh(u,v):kc(u.x,u.y,v.x,v.y);const tam=this.tamCua(u.loai,u.phe)+(v.la==='nha'&&!L.ban?.1:0)+(L.ban?0:(u.to?.3:0)+(v.to?.35:0))+(L.ban&&this.coDoi&&this.cheo(u,v)>0?.9:0);
  if(u.ra>0){u.ra-=dt;u.hd='danh';if(u.ra<=0){const c=this.congCua(u.loai,u.phe)*(u.p2?1.25:1);if(L.xuyen){const X1=v.cx??v.x,Y1=v.cy??v.y,l=Math.max(.3,kc(u.x,u.y,X1,Y1)),k=(Math.max(l,tam)+1.6)/l;this.ten.push({x:u.x,y:u.y,z:.75,m:v.id,tx:u.x+(X1-u.x)*k,ty:u.y+(Y1-u.y)*k,cong:c,a:u,t:0,lau:l*k/13,xuyen:1,trung:new Set(),n:0});this.bao('ban',u.x,u.y,{loai:u.loai})}else if(L.ban){this.ten.push({x:u.x,y:u.y,z:.9,m:v.id,tx:v.cx??v.x,ty:v.cy??v.y,cong:c,a:u,t:0,lau:L.ban===2?Math.max(.6,d/(L.goi?6.5:5.6)):Math.max(.15,d/9),da:L.ban===2?L.no+(this.tinh(u.phe,u.loai)?.no||0):0,to:L.goi?1.4:1,lao:u.loai==='lao'||L.lao,vk:L.vk,qk:quaiU(u)});if(L.ban===1&&u.don%2===0&&this.tinh(u.phe,u.loai)?.doi)this.ten.push({...this.ten[this.ten.length-1],y:u.y+.2,t:-.13});this.bao(L.ban===2?'nemda':'ban',u.x,u.y,{loai:u.loai,vk:L.vk,q:quaiU(u)})}else if(d<tam+.6){if(L.ngua){if(u.chay>.8&&u.loai!=='sat')this.bao('huc',u.x,u.y,{x1:v.cx??v.x,y1:v.cy??v.y,id:u.id});u.chay=0}this.danhTrung(u,v,c,L);this.bao(v.la==='nha'?'dap':'chem',v.cx??v.x,v.cy??v.y,{loai:u.loai,x0:u.x,y0:u.y,vs:v.loai,la:v.la,id:v.id,don:u.don,q:quaiU(u)});const lan_=L.lan||(u.loai==='canve'&&this.phe[u.phe].cn.lua?1:0);if(lan_)for(const w of this.linh)if(w!==v&&w.phe!==u.phe&&kc(w.x,w.y,v.la==='nha'?u.x:v.x,v.la==='nha'?u.y:v.y)<lan_)this.danhTrung(u,w,c*.55,L)}}return true}
  if(L.min&&v.la!=='nha'&&d<L.min){const k=TOC(u)*.8*dt/(d||1),x=u.x,y=u.y;this.buoc(u,(u.x-v.x)*k,(u.y-v.y)*k);if(u.x!==x||u.y!==y){this.quay(u,u.x-v.x,u.y-v.y);u.hd='di'}else u.hd='dung';return true}
  if(d<=tam&&L.goi&&(u.mo||0)<1){u.duong=null;this.quay(u,v.cx-u.x,v.cy-u.y);if(u.hd!=='mo'){u.hd='mo';u.hdT=0}u.mo=Math.min(1,(u.mo||0)+dt/2.6);return true}
  if(d<=tam||u.hoi>0&&d<=tam+.35&&(u.hd==='danh'||u.hd==='dung')){u.duong=null;this.quay(u,(v.cx??v.x)-u.x,(v.cy??v.y)-u.y);if(u.hoi<=0){const nh=L.nhip*(this.tinh(u.phe,u.loai)?.nhip||1);u.hoi=nh;u.ra=nh*.42;u.hd='danh';u.hdT=0;u.don=(u.don??u.id)+1;this.bao('vung',u.x,u.y,{loai:u.loai,q:quaiU(u)})}else if(u.hd!=='danh'||u.hdT>L.nhip*.8)u.hd='dung';return true}
  if(v.la==='linh'){u.lai=(u.lai||0)-dt;if(u.lai<=0||!u.duong){if(d<2.6&&this.thong(u.x,u.y,v.x,v.y)){u.duong={D:[[v.x,v.y]],toi:true,i:0};u.lai=.15}else{u.duong=null;u.lai=.7+this.r()*.4}}}
  const R=v.la==='nha'?{x0:v.x,y0:v.y,x1:v.x+v.o-1,y1:v.y+v.o-1,kin:1}:d<3.2&&!this.cH[(v.x|0)+(v.y|0)*N]?{x0:v.x|0,y0:v.y|0,x1:v.x|0,y1:v.y|0,x:v.x,y:v.y}:{x0:v.x|0,y0:v.y|0,x1:v.x|0,y1:v.y|0,kin:1};const k=this.toiCho(u,R,dt,()=>false);if(k===null){u.boQua=v.id;return false}if(k===true){const o=v.o||0,x=Math.max(v.x,Math.min(v.x+o,u.x)),y=Math.max(v.y,Math.min(v.y+o,u.y)),l=kc(u.x,u.y,x,y)||1,b=TOC(u)*.7*dt,x_=u.x,y_=u.y;this.buoc(u,(x-u.x)/l*b,(y-u.y)/l*b);if(kc(u.x,u.y,x_,y_)<b*.2&&(u.kd=(u.kd||0)+dt)>.5){u.kd=0;u.boQua=v.id;u.hd='dung';return false}this.quay(u,x-u.x,y-u.y);u.hd='di'}return true}
 capLinh(u,dt){
  const L=LINH[u.loai];this.cH=this.luoiCua(u);u.hdT+=dt;if(u.lui){const q=u.lui,l=kc(u.x,u.y,q.x,q.y),b=Math.max(3.4,TOC(u)*1.3)*dt;if(l<=b){u.x=q.x;u.y=q.y;u.lui=null;if(this.cH[(u.x|0)+(u.y|0)*N]){const o=this.oGan(u.x,u.y,0,8);if(o)u.lui={x:o[0],y:o[1]}}}else{this.quay(u,q.x-u.x,q.y-u.y);u.x+=(q.x-u.x)/l*b;u.y+=(q.y-u.y)/l*b;u.hd='di'}u.duong=null;return}if(u.to){if(!u.p2&&u.mau<u.toi*.5){u.p2=1;this.bao('giandu',u.x,u.y,{id:u.id,phe:u.phe})}else if(u.p2&&u.mau>u.toi*.75)u.p2=0}if(u.mau<u.toi&&this.t-(u.bi??-99)>5){const h=this.tinh(u.phe,u.loai)?.hoi;if(h)u.mau=Math.min(u.toi,u.mau+h*dt)}if(L.tau&&u.mau<u.toi&&this.t-(u.bi||-99)>6){for(const b of this.nha)if(b.phe===u.phe&&b.loai==='ben'&&b.tien>=1&&this.kcHinh(u,b)<3){u.mau=Math.min(u.toi,u.mau+3*dt);break}}if(u.hoi>0)u.hoi-=dt;
  if(L.ngua){if(u.hd==='di')u.chay=Math.min(3,(u.chay||0)+dt);else if(u.hd==='dung')u.chay=Math.max(0,(u.chay||0)-dt*2)}
  if(u.loai==='tu'&&this.capTu(u,dt))return;
  const v=u.viec;if(v?.t==='buon'){this.capBuon(u,dt);return}
  if(u.loai!=='dan'&&!L.hoa){
   u.quet-=dt;let m=u.dich&&this.map.get(u.dich);if(m&&m.mau<=0)m=null;
   if((!v||v.t==='tien'||v.t==='giu'||v.t==='tuan')&&u.the!==3){const xaQ=v||u.the===0?Math.min(8,L.nhin-1):u.the===1?5:L.tam+.5,day_=u.the===0?9:5;
    if(u.quet<=0){u.quet=.35+this.r()*.15;const n=this.gan(u,xaQ,!!v);if(n&&(!m||m.la==='nha'||kc(u.x,u.y,m.x,m.y)>L.tam+1)&&n.id!==u.boQua)m=n;else if(u.quet<.36&&this.r()<.3)u.boQua=0;if(u.thu){const q=this.map.get(u.thu);if(!m&&q&&q.mau>0)m=q;u.thu=0}
     if(!v&&m&&m.la!=='nha'&&u.nha0&&kc(u.x,u.y,u.nha0.x,u.nha0.y)>day_)m=null;if(m&&v?.t==='giu'){const g=this.map.get(v.m);if(g&&kc(u.x,u.y,g.cx??g.x,g.cy??g.y)>8)m=null}if(m&&!v&&u.the===2&&(m.la==='nha'?this.kcHinh(u,m):kc(u.x,u.y,m.x,m.y))>L.tam+.05)m=null}
    if(m){if(!v&&!u.nha0)u.nha0={x:u.x,y:u.y};u.dich=m.id;if(this.danh(u,m,dt))return;u.dich=0;u.duong=null}else if(u.dich){u.dich=0;u.duong=null;u.ra=0}
    if(!v){if(u.nha0){if(kc(u.x,u.y,u.nha0.x,u.nha0.y)>1.5){const h=u.nha0,k=this.toiCho(u,{x0:h.x|0,y0:h.y|0,x1:h.x|0,y1:h.y|0,x:h.x,y:h.y},dt,()=>kc(u.x,u.y,h.x,h.y)<.6);if(k!==false)u.nha0=null}else u.nha0=null;return}if(u.hd!=='danh'||u.hdT>L.nhip)u.hd='dung';return}
   }else{u.dich=0}
   if(!v&&u.the===3){u.hd='dung';return}
  }
  if(!v){u.hd='dung';return} if(v.t!=='tien'&&v.t!=='di')u.nha0=null;
  if(v.t==='giu'||v.t==='theo'){const g=this.map.get(v.m);if(!g||g.mau<=0||(g.la==='linh'&&g.o)){this.tiep(u);return}const x=g.cx??g.x,y=g.cy??g.y,d=g.la==='nha'?this.kcHinh(u,g):kc(u.x,u.y,x,y);u.lai=(u.lai||0)-dt;if(d<2.2){u.duong=null;u.hd='dung';return}if(u.lai<=0){u.duong=null;u.lai=.8}this.toiCho(u,{x0:x|0,y0:y|0,x1:x|0,y1:y|0,kin:1},dt,()=>false);return}
  if(v.t==='vao'){const b=this.map.get(v.m);if(!b||b.tien<1||b.trong.length>=NHA[b.loai].chua||u.dv){this.tiep(u);return}const k=this.toiCho(u,{x0:b.x,y0:b.y,x1:b.x+b.o-1,y1:b.y+b.o-1,kin:1},dt,()=>this.kcHinh(u,b)<.8);if(k===null)this.tiep(u);else if(k&&!u.o){u.o=b.id;u.viec=null;u.duong=null;b.trong.push(u)}return}
  if(v.t==='di'||v.t==='tien'||v.t==='tuan'){u.nha0=null;const k=this.toiCho(u,{x0:v.x|0,y0:v.y|0,x1:v.x|0,y1:v.y|0,x:v.x,y:v.y},dt,()=>kc(u.x,u.y,v.x,v.y)<.18||(u.ket>0&&kc(u.x,u.y,v.x,v.y)<1.6));if(k!==false){if(v.t==='tuan'){const q=v.ve?v.b:v.a;v.ve=!v.ve;v.x=q.x;v.y=q.y;v.nh=null;u.duong=null}else this.tiep(u)}return}
  if(v.t==='danh'){const m=this.map.get(v.m);if(v.cho>0){v.cho-=dt;u.hd='dung';if(m&&m.mau>0)this.quay(u,(m.cx??m.x)-u.x,(m.cy??m.y)-u.y);const g=!L.ban&&u.loai!=='dan'&&this.gan(u,L.tam+.3,false);if(g&&g!==m){v.ke=g.id;v.cho=0}return}
   if(v.ke){const g=this.map.get(v.ke);if(g&&g.mau>0&&kc(u.x,u.y,g.x,g.y)<L.tam+.6&&(!v.keT||this.t-v.keT<3)){v.keT=v.keT||this.t;if(this.danh(u,g,dt))return}v.ke=0;v.keT=0}
   if(m&&this.danh(u,m,dt)){if(u.hd==='danh')v.hut=0;return}u.ra=0;u.hd='dung';
   if(m&&m.mau>0&&m.phe!==u.phe&&!L.hoa&&!(L.chiNha&&m.la!=='nha')&&(v.hut=(v.hut||0)+1)<14){v.cho=.35+this.r()*.3;u.duong=null;u.boQua=0;return}this.tiep(u);return}
  if(v.t==='xay'){const b=this.map.get(v.m);if(!b||b.phe!==u.phe){this.tiep(u);return}if(b.tien>=1&&b.mau>=b.toi-.5){this.xongXay(u,b);return}
   const s=this.choDung(u,'b'+b.id,this.vienNha(b));let k=s?this.denCho(u,s,dt):this.toiCho(u,{x0:b.x,y0:b.y,x1:b.x+b.o-1,y1:b.y+b.o-1,kin:1},dt,()=>this.kcHinh(u,b)<.75);if(s&&k===null){v.hut=(v.hut||0)+1;if(v.hut<14)return}if(k===null){if((v.lai_=(v.lai_||0)+1)<4){u.duong=null;u.cdX=null;v.hut=0;return}this.tiep(u);return}if(k){this.quay(u,b.cx-u.x,b.cy-u.y);if(u.hd!=='bua'){u.hd='bua';u.hdT=0}b.tho=(b.tho||0)+1;const D=NHA[b.loai],s=dt/D.lau*(b.tho>1?.55:1)*(this.phe[u.phe].cn.cancau?1.3:1);if(b.tien<1){b.tien+=s;b.mau=Math.min(b.toi,b.mau+b.toi*.92*s);if(b.tien>=1){b.tien=1;D.rao||this.phe[b.phe].tk.xay++;this.bao('xong',b.cx,b.cy,{loai:b.loai,phe:b.phe})}}else if(this.phe[u.phe].go>0){b.mau=Math.min(b.toi,b.mau+b.toi*s*.8);this.phe[u.phe].go=Math.max(0,this.phe[u.phe].go-dt*.6)}this.goNhip(u,dt,'bua')}return}
  if(v.t==='nop'){this.diNop(u,dt,()=>this.tiep(u));return}
  if(v.t==='cay'){const b=this.map.get(v.m);if(!b){this.tiep(u);if(!u.viec&&this.tu_(u.phe))this.timViec(u,'thit');return}if(b.tien<1){u.viec={t:'xay',m:b.id};return}if(u.vac>=this.goiCua(u)||(u.vac>0&&(u.vacLoai!=='thit'||u.ngon!=='lua'))){this.diNop(u,dt,()=>{});return}
   if(b.chu!==u.id&&this.map.get(b.chu)){this.tiep(u);return}b.chu=u.id;const gx=b.cx+Math.sin(this.t*.13+b.id)*.75,gy=b.cy+Math.cos(this.t*.11+b.id)*.75;const k=this.toiCho(u,{x0:b.x+1,y0:b.y+1,x1:b.x+1,y1:b.y+1,x:gx,y:gy},dt,()=>kc(u.x,u.y,b.cx,b.cy)<1.35);if(k===null){this.tiep(u);return}
   if(k&&b.het){if(this.phe[u.phe].go<75){this.bao('thieugieo',u.x,u.y,{phe:u.phe});this.tiep(u);return}this.phe[u.phe].go-=75;b.thuc=this.ruongDay(u.phe);b.het=0;b.nhac=0}if(k){if(u.hd!=='ruong'){u.hd='ruong';u.hdT=0}const q=this.khai(u.phe,'ruong')*dt;u.vacLoai='thit';u.ngon='lua';u.vac+=q;b.thuc-=q;if(b.thuc<45&&!b.nhac){b.nhac=1;this.bao('sapchay',b.cx,b.cy,{phe:u.phe})}if(b.thuc<=0&&!this.tu_(u.phe)){b.thuc=0;u.viec=u.vac>=1?{t:'nop'}:null;u.duong=null;u.hd='dung';this.nhaRuong(u);this.bao('hetdo',b.cx,b.cy,{phe:u.phe,loai:'ruong'});const n=this.sk.length;this.sap(b);this.sk.length=n;return}if(b.thuc<=0){if(this.phe[u.phe].go>=75){this.phe[u.phe].go-=75;b.thuc=this.ruongDay(u.phe)}else b.thuc=.01,u.vac-=q}}return}
  if(v.t==='san'){const a=this.map.get(v.m);if(u.vac>=this.goiCua(u)||a&&u.vac>0&&(u.vacLoai!=='thit'||u.ngon!=='thit')){this.diNop(u,dt,()=>{});return}
   const con=a&&a.thit>0;if(!con&&!this.tu_(u.phe)){u.ra=0;u.duong=null;u.cd=null;const n=this.thuGan(u,v.gx,v.gy,6,v.kieu);if(n&&(n.mau<=0||v.kieu!=='lon')&&n.loai!=='lon'||n&&n.mau<=0){v.m=n.id;return}this.het(u,'thu');return}if(!con){u.ra=0;u.duong=null;u.cd=null;const n=this.thuGan(u,u.x,u.y,v.xa?16:11,v.kieu);if(n){v.m=n.id;return}if(u.vac>0){u.viec={t:'nop',sau:'thit'};return}this.tiep(u);if(!u.viec)this.timViec(u,'thit');return}
   v.kieu=a.loai;const d=kc(u.x,u.y,a.x,a.y),song=a.mau>0,ban=song&&!THU[a.loai].dan;
   if(u.ra>0){u.ra-=dt;if(u.ra<=0){if(ban){this.ten.push({x:u.x,y:u.y,z:.8,m:a.id,tx:a.x,ty:a.y,cong:SAN.cong+this.phe[u.phe].doi-1,a:u,t:0,lau:Math.max(.15,d/9),vk:this.phe[u.phe].doi,lao:this.phe[u.phe].doi===2});this.bao('ban',u.x,u.y,{loai:'dan',vk:this.phe[u.phe].doi})}else if(song&&d<2.1){this.danhTrung(u,a,4);this.bao('chem',a.x,a.y,{loai:'dan',x0:u.x,y0:u.y,vs:a.loai,la:'thu',id:a.id})}}return}
   if(!song){const s=this.choDung(u,'a'+a.id,this.vongQuanh(a.x,a.y,.80,12))||this.choDung(u,'a'+a.id,this.vongQuanh(a.x,a.y,1.25,16));if(s&&this.denCho(u,s,dt)===false)return}const tam=ban?SAN.tam:1.4;if(d<=tam&&(!ban||this.thong(u.x,u.y,a.x,a.y)||d<1.5)){u.duong=null;this.quay(u,a.x-u.x,a.y-u.y);
    if(song){u.xa=0;if(u.hoi<=0){u.hoi=ban?SAN.nhip:1.1;u.ra=ban?.7:.5;u.hd=ban?'san':'danh';u.hdT=0;u.don=(u.don??u.id)+1}else if(u.hdT>1.2)u.hd='dung';return}
    if(a.hdT<.8){u.hd='dung';return}if(u.hd!=='mo'){u.hd='mo';u.hdT=0}if(u.vacLoai!=='thit'){u.vac=0;u.vacLoai='thit'}u.ngon='thit';const q=Math.min(a.thit,this.khai(u.phe,THU[a.loai].dan?'cuu':'san')*dt);u.vac+=q;a.thit-=q;this.goNhip(u,dt,'mo');return}
   if(song){u.lai=(u.lai||0)-dt;if(u.lai<=0||!u.duong){u.lai=.6;u.duong=null}}const k=this.toiCho(u,{x0:a.x|0,y0:a.y|0,x1:a.x|0,y1:a.y|0,x:song&&d>3?undefined:a.x,y:song&&d>3?undefined:a.y,kin:song&&d>3?1:0},dt,()=>false);if(k===null){v.hut=(v.hut||0)+1;if(v.hut>3){a.kinT=this.t;this.tiep(u)}}return}
  if(v.t==='lay'){let t=this.tn[v.k];if(t&&L.tau&&!t.ca)t=null;if(u.vac>=this.goiCua(u)||(t&&u.vac>0&&(u.vacLoai!==t.loai||t.loai==='thit'&&!L.tau&&u.ngon!=='qua'))){u.vl=t?t.loai:u.vacLoai;this.diNop(u,dt,()=>{});return}
   if(!t&&!this.tu_(u.phe)){const l=v.loai||u.vacLoai,x=v.g%N,y=v.g/N|0;u.cd=null;u.duong=null;const n=L.tau?this.tnGan(l,x,y,7,u):this.tnCho(l,x,y,6,u,-1);if(n)v.k=n.x+n.y*N;else if([...this.linh].some(w=>w!==u&&w.phe===u.phe&&w.viec?.t==='lay'&&this.tn[w.viec.k]?.loai===l&&kc(w.viec.k%N,w.viec.k/N|0,x,y)<6)&&(v.doi=(v.doi||0)+dt)<6)u.hd='dung';else this.het(u,l);return}
   if(!t){u.cd=null;const l=v.loai||u.vl||u.vacLoai;const n=this.tnGan(l,v.k%N,v.k/N|0,9,u);if(n)v.k=n.x+n.y*N;else if(u.vac>0){u.viec={t:'nop',sau:l}}else{this.tiep(u);if(!u.viec)this.timViec(u,l)}u.duong=null;return}
   v.loai=t.loai;let k;if(L.tau)k=this.toiCho(u,{x0:t.x,y0:t.y,x1:t.x,y1:t.y,kin:1},dt,()=>kc(u.x,u.y,t.x+.5,t.y+.5)<(u.hd==='cau'?1.75:1.3));else{
    if(!u.cd&&u.chT>this.t){u.hd='dung';return}const s=this.choDung(u,'t'+v.k,this.vongQuanh(t.x+.5,t.y+.5,.98,16));
    if(!s){const n=this.tnCho(t.loai,v.g%N,v.g/N|0,this.tu_(u.phe)?12:6,u,v.k);if(n){v.k=n.x+n.y*N;return}u.chat=1;let di_=false;if(kc(u.x,u.y,t.x+.5,t.y+.5)>2.2)di_=this.toiCho(u,{x0:t.x,y0:t.y,x1:t.x,y1:t.y,kin:1},dt,()=>false)===false&&!!u.duong;if(di_){u.chT=0;return}u.hd='dung';u.chT=this.t+.8;v.dc=(v.dc||0)+1;if(v.dc>4){v.dc=0;u.chT=0;const q=this.tnCho(t.loai,u.x,u.y,14,u,v.k);if(q){v.k=v.g=q.x+q.y*N;return}if(this.tu_(u.phe)){t.kinT=this.t;this.tiep(u);return}this.het(u,t.loai)}return}
    k=this.denCho(u,s,dt);if(k===null&&(v.hut=(v.hut||0)+1)<8)return}
   if(k===null){if(!this.tu_(u.phe)){t.kinT=this.t;this.het(u,t.loai);return}t.kinT=this.t;const n=this.tnGan(t.loai,u.x,u.y,12,u,v.k);v.hut=(v.hut||0)+1;if(n&&v.hut<5)v.k=n.x+n.y*N;else this.tiep(u);return}
   if(k){const h=t.loai==='go'?'riu':t.loai==='vang'?'cuoc':t.loai==='da'?'dapda':t.ca?'cau':'hai';if(u.hd!==h){u.hd=h;u.hdT=0}this.quay(u,t.x+.5-u.x,t.y+.5-u.y);const q=Math.min(t.luong,this.khai(u.phe,t.ca?'ca':t.loai==='thit'?'qua':t.loai)*(L.tau?2/3*(1+.25*this.phe[u.phe].cn.luoica):1)*dt);if(u.vacLoai!==t.loai){u.vac=0;u.vacLoai=t.loai}if(t.loai==='thit')u.ngon='qua';u.vac+=q;t.luong-=t.loai==='vang'&&this.phe[u.phe].cn.cuocv>1?q/1.25:q;t.rung=this.t;this.goNhip(u,dt,h);if(t.luong<=0){this.tn[v.k]=null;this.dc(v.k,this.nen[v.k]?1:0);this.bao('can',t.x+.5,t.y+.5,{loai:t.loai})}}return}
 }
 goNhip(u,dt,h){const p=(u.hdT%NHIPLAM)/NHIPLAM,q=((u.hdT-dt)%NHIPLAM)/NHIPLAM;if(q<.5&&p>=.5)this.bao(h,u.x,u.y,{h:u.h})}
 xongXay(u,b){u.cd=null;const D=NHA[b.loai];if(u.sau.length){this.tiep(u);return}if(b.loai==='ruong'){this.nhan(u,{t:'cay',m:b.id});if(u.viec)return}
  const k=(D.rao?[...this.nha].sort((a,b)=>kc(a.cx,a.cy,u.x,u.y)-kc(b.cx,b.cy,u.x,u.y)):this.nha).find(q=>q.phe===u.phe&&q.tien<1&&(!D.rao||NHA[q.loai].rao)&&kc(q.cx,q.cy,u.x,u.y)<(D.rao?6:9));if(k){this.nhan(u,{t:'xay',m:k.id});return}
  if(!this.tu_(u.phe)){this.tiep(u);return}
  if(D.nop){let m=null,d=8;for(const l of D.nop){const n=this.tnGan(l,b.cx,b.cy,8,u);if(n&&kc(n.x,n.y,b.cx,b.cy)<d){d=kc(n.x,n.y,b.cx,b.cy);m=n}}if(m){this.nhan(u,{t:'lay',k:m.x+m.y*N});return}}
  if(u.vl){this.timViec(u,u.vl);if(u.viec&&u.viec.t!=='xay')return}this.tiep(u)}
 timViec(u,l){if(l==='thit'&&u.loai!=='thuyenca'){const a=this.thuGan(u,u.x,u.y,11);if(a){this.nhan(u,{t:'san',m:a.id});return}}const n=this.tnGan(l,u.x,u.y,u.loai==='thuyenca'?40:14,u);if(n){this.nhan(u,{t:'lay',k:n.x+n.y*N});return}if(l==='thit'&&u.loai!=='thuyenca'){const b=this.nha.find(q=>q.phe===u.phe&&q.loai==='ruong'&&(!q.chu||!this.map.get(q.chu)));if(b){this.nhan(u,{t:'cay',m:b.id});return}}u.viec=null}
 tnGan(l,x,y,r,u,tru=-1){const ta=u?.loai==='thuyenca',C=ta?this.thuy:this.chan;let t=null,m=r+.01;const x0=Math.max(0,x-r|0),x1=Math.min(N-1,x+r|0),y0=Math.max(0,y-r|0),y1=Math.min(N-1,y+r|0);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const q=this.tn[i+j*N];if(!q||q.loai!==l||i+j*N===tru||q.kinT&&this.t-q.kinT<100||ta&&!q.ca)continue;let d=kc(i,j,x,y)+(u?((i*7+j*13+u.id*5)%5)*.12:0);if(d<m){let ho=false;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.trong(i+a,j+b)&&!C[i+a+(j+b)*N]){ho=true;break}if(ho){m=d;t=q}}}return t}
 diNop(u,dt,xong){const v=u.viec,ta=u.loai==='thuyenca';let b=v.kho&&this.map.get(v.kho);if(!b||b.tien<1){b=v.m&&v.t==='nop'&&this.map.get(v.m);if(!b||!nhanDo(NHA[b.loai],u)||ta&&b.loai!=='ben'){let m=1e9;b=null;for(const q of this.nha)if(q.phe===u.phe&&q.tien>=1&&nhanDo(NHA[q.loai],u)&&(!ta||q.loai==='ben')){const d=this.kcHinh(u,q)+(u.khoX?.id===q.id&&u.khoX.t>this.t?400:0);if(d<m){m=d;b=q}}}if(!b){u.hd='dung';return}v.kho=b.id;u.duong=null}
  const k=this.toiCho(u,{x0:b.x,y0:b.y,x1:b.x+b.o-1,y1:b.y+b.o-1,kin:1},dt,()=>this.kcHinh(u,b)<.8);if(k===null){u.khoX={id:b.id,t:this.t+8};v.kho=0;return}if(k){if(u.vac>0){const q=Math.round(u.vac);this.phe[u.phe][u.vacLoai]+=q;this.phe[u.phe].tk.thu+=q;this.phe[u.phe].tk.r[u.vacLoai]+=q;this.bao('nop',u.x,u.y,{loai:u.vacLoai,q,phe:u.phe})}u.vac=0;v.kho=0;u.duong=null;if(v.sau&&this.tu_(u.phe)){const l=v.sau;u.viec=null;this.timViec(u,l)}xong()}}
 capNha(b,dt){b.tho=0;const D=NHA[b.loai],P=this.phe[b.phe];if(b.tien<1)return;
  if(b.hang.length){const h=b.hang[0];h.t+=dt*Math.max(1,P.he)*(LINH[h.loai]&&P.D.luyen?.[b.loai]||1);if(h.t>=h.lau){b.hang.shift();if(h.loai==='doi'||h.loai==='cn'){if(h.loai==='doi'){P.doi++;P.len=0;P.tk.doi.push(this.t);this.bao('doi',b.cx,b.cy,{phe:b.phe,doi:P.doi})}else{P.cn[h.k]++;this.bao('cn',b.cx,b.cy,{phe:b.phe,k:h.k})}for(const u of[...this.linh,...this.nha.flatMap(q=>q.trong)])if(u.phe===b.phe){const m=this.mauToi(u.loai,u.phe);if(m>u.toi){u.mau+=m-u.toi;u.toi=m}u.hs=this.tocHe(u.loai,u.phe)}if(h.k==='xaydung')for(const q of this.nha)if(q.phe===b.phe){const m=this.nhaMau(q.loai,q.phe);q.mau*=m/q.toi;q.toi=m}}else{const g=b.hen||{x:b.cx+.5,y:b.cy+b.o/2+1.5};const u=this.themLinh(h.loai,b.phe,0,0),C=LINH[h.loai].tau?this.thuy:this.chan;let t=null,m=1e9;// nha bi vay kin thi tim o trong xa dan; tranh o khuat sau mai nha va o da co quan dung
for(let r=1;r<=14&&!t;r++)for(let y=b.y-r;y<b.y+b.o+r;y++)for(let x=b.x-r;x<b.x+b.o+r;x++)if((y===b.y-r||y===b.y+b.o+r-1||x===b.x-r||x===b.x+b.o+r-1)&&this.trong(x,y)&&!C[x+y*N]){let d=kc(g.x,g.y,x+.5,y+.5);for(let k=1;k<4;k++){const q=x+k<N&&y+k<N&&this.oNha[x+k+(y+k)*N];if(q&&!NHA[q.loai].rao&&!NHA[q.loai].di){d+=b.hen?1:4;break}}if(this.linh.some(w=>w!==u&&!w.viec&&kc(w.x,w.y,x+.5,y+.5)<.8))d+=1.6;if(d<m){m=d;t=[x+.5,y+.5]}}if(t){u.x=t[0];u.y=t[1]}P.tk.luyen++;if(h.loai==='xebuon'&&!(b.hen&&this.map.get(b.hen.m))){const c=[...this.choLang].sort((p,q)=>kc(p.cx,p.cy,b.cx,b.cy)-kc(q.cx,q.cy,b.cx,b.cy))[0];this.nhan(u,{t:'buon',m:b.id,k:c.id});this.bao('ra',u.x,u.y,{loai:h.loai,phe:b.phe});return}this.bao('ra',u.x,u.y,{loai:h.loai,phe:b.phe});if(h.loai==='thuyenca'&&(!b.hen||this.tn[b.hen.k]?.ca)){if(b.hen)this.nhan(u,{t:'lay',k:b.hen.k});else if(this.tu_(b.phe))this.timViec(u,'thit');return}if(b.hen){const q=b.hen.k!==undefined&&this.tn[b.hen.k],n=b.hen.k!==undefined?this.oNha[b.hen.k]:null;if(h.loai==='dan'&&q)this.nhan(u,{t:'lay',k:b.hen.k});else if(h.loai==='dan'&&n&&n.loai==='ruong')this.nhan(u,{t:'cay',m:n.id});else this.nhan(u,{t:h.loai==='dan'?'di':'tien',x:g.x+this.r()*1.4-.7,y:g.y+this.r()*1.4-.7})}}}}
  if(b.trong.length)for(const u of b.trong)u.mau=Math.min(u.toi,u.mau+2.5*dt);
  if(b.dv.length){const q=b.dv.length*.7*dt;P.vang+=q;P.tk.thu+=q;P.tk.r.vang+=q}
  if(D.ban){b.hoi-=dt;if(b.hoi<=0){b.hoi=.3;const q={x:b.cx,y:b.cy,phe:b.phe};const v=this.gan(q,D.ban.tam);if(v){b.hoi=D.ban.nhip;this.ten.push({x:b.cx,y:b.cy,z:b.loai==='thap'?3:2,m:v.id,tx:v.x,ty:v.y,cong:D.ban.cong+P.cn.ten+P.cn.hoahoc,a:b,t:0,lau:Math.max(.2,kc(b.cx,b.cy,v.x,v.y)/9)});const them=(D.ban.so||1)-1+Math.min(b.loai==='dai'?10:5,b.trong.filter(u=>u.loai==='dan'||LINH[u.loai].ban===1).length);for(let i=0;i<them;i++)this.ten.push({x:b.cx+(i%2?.5:-.5)*(1+i*.3),y:b.cy+(i%2?-.4:.4),z:1.6,m:v.id,tx:v.x,ty:v.y,cong:6+P.cn.ten+P.cn.hoahoc,a:b,t:-.06*(i+1),lau:Math.max(.2,kc(b.cx,b.cy,v.x,v.y)/9)});this.bao('ban',b.cx,b.cy)}}}}
 capTen(dt){for(const a of this.ten){a.t+=dt;if(a.xuyen){const p=Math.min(1,a.t/a.lau),x=a.x+(a.tx-a.x)*p,y=a.y+(a.ty-a.y)*p,L=LINH[a.a.loai],q0=a.p0||0;a.p0=p;const n=Math.max(1,Math.ceil((p-q0)*kc(a.x,a.y,a.tx,a.ty)/.4));for(let i=1;i<=n;i++){const q=q0+(p-q0)*i/n,X=a.x+(a.tx-a.x)*q,Y=a.y+(a.ty-a.y)*q;for(let b=-1;b<=1;b++)for(let d=-1;d<=1;d++){const o=this.luoi.get((X/2|0)+b+((Y/2|0)+d)*128);if(o)for(const w of o)if(w.phe!==a.a.phe&&w.mau>0&&!w.o&&!a.trung.has(w.id)&&kc(w.x,w.y,X,Y)<(LINH[w.loai].tau?.9:.5)){a.trung.add(w.id);this.danhTrung(a.a,w,a.cong*Math.max(.45,1-.12*a.n++),L);this.bao('trungten',w.x,w.y,{la:'linh',vs:w.loai,id:w.id,x0:a.x,y0:a.y})}}}
   if(p>=1){a.het=1;const v=this.map.get(a.m);if(v&&v.la==='nha'&&v.mau>0){this.danhTrung(a.a,v,a.cong,L);this.bao('trungten',v.cx,v.cy,{la:'nha',vs:v.loai,id:v.id,x0:a.x,y0:a.y})}else this.bao('tendat',x,y,{x0:a.x,y0:a.y})}continue}const v=this.map.get(a.m),p=a.a.phe;if(v&&!a.da&&(v.la!=='linh'||this.phe[p]?.cn.dandao)){a.tx=v.cx??v.x;a.ty=v.cy??v.y}if(a.t<a.lau)continue;a.het=1;
  if(a.da){this.bao('trungda',a.tx,a.ty,{to:a.to});const L=LINH[a.a.loai];if(v&&v.la==='nha'&&v.mau>0)this.danhTrung(a.a,v,a.cong,L);if(!L.chiNha||!v||v.la!=='nha')for(const w of this.linh)if(w.mau>0){const d=kc(w.x,w.y,a.tx,a.ty);if(d<a.da)this.danhTrung(a.a,w,a.cong*(1-.45*d/a.da),L)}continue}
  if(v&&v.mau>0&&(v.la!=='linh'||kc(v.x,v.y,a.tx,a.ty)<1.0)){this.danhTrung(a.a,v,a.cong,a.vk?DANH_DAN[a.vk-1]:LINH[a.a.loai]);this.bao('trungten',v.cx??v.x,v.cy??v.y,{la:v.la,vs:v.loai,id:v.id,x0:a.x,y0:a.y})}else this.bao('tendat',a.tx+this.r()*.6-.3,a.ty+this.r()*.6-.3,{x0:a.x,y0:a.y})}this.ten=this.ten.filter(a=>!a.het)}
 doiPhe(v,p,u){this.nhaRuong(v);const c=v.phe;v.phe=p;v.viec=null;v.sau=[];v.duong=null;v.dich=0;v.nha0=null;v.the=0;v.thu=0;v.ra=0;v.hd='dung';v.hs=this.tocHe(v.loai,p);this.phe[c].tk.mat++;this.phe[p].tk.giet++;for(const w of this.linh)if(w.phe===p){if(w.dich===v.id)w.dich=0;if(w.viec?.m===v.id&&w.viec.t==='danh')this.tiep(w)}this.bao('cai',v.x,v.y,{phe:p,loai:v.loai,id:v.id})}
 // tu si: chua thuong, cai dao, thanh tich. Tra ve true neu da lo xong nhip nay
 capTu(u,dt){const v=u.viec,P=this.phe[u.phe];u.tin=Math.min(1,(u.tin??1)+dt/(P.cn.giacngo?22:33));const niem=()=>{if(u.hd!=='danh'){u.hd='danh';u.hdT=0}else if(u.hdT>1.2){u.hdT=0;this.bao('tung',u.x,u.y,{phe:u.phe})}};
  if(v?.t==='danh'){const m=this.map.get(v.m);if(!m||m.mau<=0||m.la!=='linh'||m.phe===u.phe||m.o||m.loai==='vua'||u.dv){u.cd=0;this.tiep(u);return true}const d=kc(u.x,u.y,m.x,m.y),tam=this.tamCua('tu',u.phe);
   if(d>tam+(u.cd>0?1.6:0)){u.cd=0;u.lai=(u.lai||0)-dt;if(u.lai<=0){u.lai=.7;u.duong=null}if(this.toiCho(u,{x0:m.x|0,y0:m.y|0,x1:m.x|0,y1:m.y|0,kin:1},dt,()=>false)===null)this.tiep(u);return true}
   u.duong=null;this.quay(u,m.x-u.x,m.y-u.y);if(u.tin<1){u.hd='dung';return true}const c0=u.cd||0;u.cd=c0+dt;u.cdM=m.id;m.niem=this.t;niem();const kh=m.loai==='sat'?.14:m.loai==='tu'?.15:LINH[m.loai].may||LINH[m.loai].tau?.12:.27;if(u.cd>3.6&&(Math.floor(u.cd)>Math.floor(c0)&&this.r()<kh||u.cd>(m.loai==='sat'?14:9.5))){u.cd=0;u.tin=0;this.doiPhe(m,u.phe,u);this.tiep(u)}return true}
  u.cd=0;
  if(v?.t==='nhat'){const q=this.map.get(v.m);if(!q||q.giu||q.nha||u.dv){this.tiep(u);return true}const k=this.toiCho(u,{x0:q.x|0,y0:q.y|0,x1:q.x|0,y1:q.y|0,x:q.x,y:q.y},dt,()=>kc(u.x,u.y,q.x,q.y)<.8);if(k===null)this.tiep(u);else if(k){u.dv=q.id;q.giu=u.id;this.bao('nhat',u.x,u.y,{phe:u.phe});this.tiep(u);if(!u.viec){let b=null,m=1e9;for(const w of this.nha)if(w.phe===u.phe&&w.loai==='tuvien'&&w.tien>=1){const d=this.kcHinh(u,w);if(d<m){m=d;b=w}}if(b)this.nhan(u,{t:'cat',m:b.id})}}return true}
  if(v?.t==='cat'){const b=this.map.get(v.m);if(!b||b.loai!=='tuvien'||b.phe!==u.phe||b.tien<1||!u.dv){this.tiep(u);return true}const k=this.toiCho(u,{x0:b.x,y0:b.y,x1:b.x+b.o-1,y1:b.y+b.o-1,kin:1},dt,()=>this.kcHinh(u,b)<.8);if(k===null)this.tiep(u);else if(k){const q=this.map.get(u.dv);q.giu=0;q.nha=b.id;b.dv.push(q.id);u.dv=0;this.bao('cat',b.cx,b.cy,{phe:u.phe,n:b.dv.length});this.tiep(u)}return true}
  if(v||u.dv)return false;
  u.quet-=dt;let w=u.chuaM&&this.map.get(u.chuaM);if(w&&(w.mau<=0||w.mau>=w.toi||w.phe!==u.phe||w.o||kc(w.x,w.y,u.x,u.y)>this.tamCua('tu',u.phe)+.5))w=null;if(!w&&u.quet<=0){u.quet=.6;w=this.nguoiGan(u.x,u.y,this.tamCua('tu',u.phe),q=>q!==u&&q.phe===u.phe&&q.mau<q.toi-.5&&!LINH[q.loai].may&&!LINH[q.loai].tau)}u.chuaM=w?w.id:0;
  if(w){this.quay(u,w.x-u.x,w.y-u.y);niem();w.mau=Math.min(w.toi,w.mau+3.2*(P.D.chua||1)*dt);w.duocChua=this.t;return true}return false}
 capBuon(u,dt){const v=u.viec;let A=this.map.get(v.m);if(!A||A.phe!==u.phe||A.tien<1){A=this.nha.find(b=>b.phe===u.phe&&b.loai==='cho'&&b.tien>=1);if(!A){this.tiep(u);return}v.m=A.id}const B=this.map.get(v.k);if(!B||B.la==='nha'&&B.phe===u.phe){this.tiep(u);return}const C=v.ve?A:B;
  const k=this.toiCho(u,{x0:C.x,y0:C.y,x1:C.x+C.o-1,y1:C.y+C.o-1,kin:1},dt,()=>this.kcHinh(u,C)<.95);if(k===null){v.hut=(v.hut||0)+1;if(v.hut>3)this.tiep(u)}else if(k){if(v.ve){if(u.hang){const q=Math.round(kc(A.cx,A.cy,B.cx,B.cy)*1.15);this.phe[u.phe].vang+=q;this.phe[u.phe].tk.thu+=q;this.phe[u.phe].tk.r.vang+=q;this.bao('nop',u.x,u.y,{loai:'vang',q,phe:u.phe})}u.hang=0;v.ve=0}else{u.hang=1;v.ve=1}v.hut=0;u.duong=null}}
 // phan tram ban do phe p da do; may choi mot minh thi khong ghi nen tra ve null
 nhin(p){if(this.nhinC)return this.nhinC[p];if(p===1&&this.may.length===1)return null;let q=0;for(const v of this.phe[p].thay)if(v)q++;return Math.round(100*q/(N*N))}
 moHet(){if(!this.nhinC)this.nhinC=[this.nhin(0),this.nhin(1)];this.phe[0].thay.fill(2);for(const b of this.nha)b.thay=true}
 capNhatNhin(){for(const P of this.phe){if(P.i===1&&this.may.length===1)continue;if(P.D.lo&&!P.daLo){P.daLo=1;const g=this.goc[1-P.i];for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i+j*j<20)P.thay[g.x+i+(g.y+j)*N]=1;if(P.i===0)for(const b of this.nha)if(b.phe===1&&b.loai==='chinh')b.thay=true}const T=P.thay;for(let i=0;i<T.length;i++)if(T[i]===2)T[i]=1;const xem=(x,y,r)=>{const q=r*r,x0=Math.max(0,x-r|0),x1=Math.min(N-1,x+r|0),y0=Math.max(0,y-r|0),y1=Math.min(N-1,y+r|0);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if((i+.5-x)**2+(j+.5-y)**2<=q)T[i+j*N]=2};for(const u of this.linh)if(u.phe===P.i)xem(u.x,u.y,LINH[u.loai].nhin+(this.doCao(u.x,u.y)>.6?2:0));for(const a of this.thu)if(a.phe===P.i&&a.mau>0)xem(a.x,a.y,3);for(const b of this.nha){if(b.phe===P.i)xem(b.cx,b.cy,b.tien<1?3:NHA[b.loai].nhin+b.o/2+(P.cn.canh&&!NHA[b.loai].rao?3:0));else if(P.i===0&&T[(b.cx|0)+(b.cy|0)*N]===2)b.thay=true}}}
}
// ================= MAY DICH =================
const nD_=D=>D.length;
class May{
 constructor(T,p,k){this.T=T;this.p=p;this.K=KHO[k];this.kieuKho=k;this.cho=0;this.dot=0;this.hen=this.K.cho*(T.che==='giau'?.7:1);this.quan=new Set();this.het={};this.kieu=0}
 chay(dt){this.cho-=dt;if(this.cho>0)return;this.cho=this.K.nghi;const T=this.T,p=this.p,P=T.phe[p],K=this.K;
  const D=[],Q=[],Tu=[],Xb=[],Tc=[],Ht=[];let Vu=null;for(const u of T.linh)if(u.phe===p)u.loai==='vua'?Vu=u:(u.loai==='dan'?D:u.loai==='thuyenca'?Tc:LINH[u.loai].tau?Ht:u.loai==='tu'?Tu:u.loai==='xebuon'?Xb:Q).push(u);
  const Mq=l=>T.tk(p,l),co=l=>Mq(l).some(b=>b.tien>=1),chinh=Mq('chinh').find(b=>b.tien>=1);
  const g=chinh||{cx:T.goc[p].x,cy:T.goc[p].y,hang:[],id:0};const quanNha=['trai','ban','chuong','xuong','dai'].flatMap(Mq),trai=Mq('trai'),ruong=Mq('ruong');const dl=(n,b=g)=>b.hang.filter(h=>h.loai===n).length;
  const Mv=T.goc[1-p];
  // bao ve nha
  const B=P.boi;const biDanh=B&&T.t-B.t<4&&kc(B.vx,B.vy,g.cx,g.cy)<17;
  if(biDanh){const s=Q.filter(u=>!u.viec||u.viec.t!=='danh');if(s.length)T.lenh(p,{t:'tien',ds:s.map(u=>u.id),x:B.x,y:B.y});this.veNha=T.t+3}
  // dan
  if(Vu&&!Vu.viec){const b=Mq('dai').find(b=>b.tien>=1&&b.trong.length<20&&b.mau>b.toi*.2)||(chinh&&chinh.trong.length<15&&chinh.mau>chinh.toi*.2?chinh:null);if(b)T.nhan(Vu,{t:'vao',m:b.id});else if(biDanh&&B)T.nhan(Vu,{t:'di',x:Math.max(3,Math.min(N-3,Vu.x+(Vu.x-B.x)*2)),y:Math.max(3,Math.min(N-3,Vu.y+(Vu.y-B.y)*2))})}
  if(T.coBien)this.bien(P,Mq,D,Tc,Ht,xay_=>this.xayBen(D),g);
  const chinhs=Mq('chinh').filter(b=>b.tien>=1);let soDan=D.length;for(const b of chinhs)soDan+=dl('dan',b);const muc=Math.min(K.dan,P.doi===1?18:P.doi===2?30:99)-(P.doi===2&&!P.len&&nD_(D)>=22&&P.thit<800&&!T.dkDoi(p)?8:0);
  for(const b of chinhs)if(soDan<muc&&dl('dan',b)<(P.thit>250?2:1)&&T.lenh(p,{t:'luyen',m:b.id,loai:'dan'})===1)soDan++;
  const dang=T.nha.filter(b=>b.phe===p&&b.tien<1);for(const b of dang){if(!D.some(u=>u.viec?.t==='xay'&&u.viec.m===b.id)){const u=this.tho(D,b.cx,b.cy);if(u)T.lenh(p,{t:'xay',ds:[u.id],m:b.id})}}
  const cho=T.cho(p),dan=T.dan(p)+T.dangLuyen(p);const xay=(l,n=1,gx,gy)=>{if(dang.filter(b=>b.loai===l).length>=(l==='nha'?P.doi:l==='ruong'?3:1)||T.dieuKien(p,l)||!T.du(p,T.giaN(p,l)))return false;const c=this.choDat(l,gx??g.cx,gy??g.cy)||(gx===undefined&&l!=='ruong'?this.choDat(l,g.cx,g.cy,26):null);if(!c){this.het[l]=T.t+45;return false}const u=this.tho(D,c[0],c[1]);if(!u)return false;const ds=[u.id];for(let i=1;i<n;i++){const w=this.tho(D.filter(q=>!ds.includes(q.id)),c[0],c[1]);if(w)ds.push(w.id)}const r=T.lenh(p,{t:'dat',loai:l,x:c[0],y:c[1],ds});return typeof r==='object'};
  const bui=T.tnGan('thit',g.cx,g.cy,20),nD=D.length;
  const giuDai=P.doi>2&&!Mq('dai').length;const xong_=l=>Mq(l).length||this.het[l]>T.t;
  if(!chinhs.length){if(!Mq('chinh').length&&nD>2)xay('chinh',5)}
  else if(cho<TD&&cho-dan<(P.doi>2?12:P.doi>1?6:trai.length?4:3)&&!(this.het.nha>T.t))xay('nha');
  else if(!xong_('kho')&&nD>=6){const t=T.tnGan('go',g.cx,g.cy,15);if(t)xay('kho',1,t.x,t.y)}
  else if(!xong_('coi')&&nD>=8)bui?xay('coi',1,bui.x,bui.y):xay('coi');
  else if(!xong_('trai')&&nD>=13)xay('trai',2);
  else if(giuDai&&!(this.het.dai>T.t)&&T.du(p,T.giaN(p,'dai')))xay('dai',5);
  else if(P.doi>1&&!xong_('cho'))xay('cho',2);
  else if(P.doi===2&&!bui&&ruong.length<6&&P.go<380){}
  else if(P.doi>1&&!xong_(this.dauTien||(this.dauTien=T.r()<.5?'ban':'chuong')))xay(this.dauTien,2);
  else if(P.doi>1&&!xong_('loren')&&nD>22)xay('loren',2);
  else if(P.doi>1&&nD>21&&!xong_('ban'))xay('ban',2);else if(P.doi>1&&nD>21&&!xong_('chuong'))xay('chuong',2);
  else if(P.doi>2&&!xong_('xuong'))xay('xuong',2);
  else if(P.doi>1&&nD>20&&!xong_('cho'))xay('cho',2);
  else if(P.doi>2&&!xong_('tuvien'))xay('tuvien',2);
  else if(P.doi>2&&nD>20&&!xong_('daihoc'))xay('daihoc',2);
  else if(K.dan>40&&P.doi>2&&chinhs.length<2&&P.go>450)xay('chinh',4);
  else if(P.go>380&&nD>17&&quanNha.length<(K.dan>25?9:6))xay(['trai','ban','chuong'].sort((a,b)=>Mq(a).length-Mq(b).length)[0],2);
  // khai thac
  const dem={go:0,vang:0,thit:0,da:0};for(const u of D){const l=u.viec?.t==='cay'?'thit':u.viec?.t==='lay'?(u.viec.loai||T.tn[u.viec.k]?.loai):u.viec?.t==='nop'?u.vacLoai:u.viec?.t==='san'?'thit':null;if(l)dem[l]++}
  for(const a of T.thu)if(a.phe===p&&a.mau>0&&!a.di&&kc(a.x,a.y,g.cx,g.cy)>7)T.lenh(p,{t:'di',ds:[a.id],x:g.cx+T.r()*4-2,y:g.cy+3.4});
  const L_=LENDOI[P.doi+1],duDan=[0,13,Math.min(20,K.dan-4),Math.min(30,K.dan-4)][P.doi]||99;const len=!P.len&&L_&&!T.dkDoi(p)&&nD>=duDan;const giaD=L_?.gia;
  const ti=nD<8?{thit:.8,go:.2,vang:0,da:0}:P.doi===1?{thit:.7,go:.3,vang:0,da:0}:P.doi===2&&(!co('cho')||ruong.length<6)?{thit:.4,go:.6,vang:0,da:0}:len?{thit:.52,go:.26,vang:.22,da:0}:{thit:.42,go:.38,vang:.20,da:P.doi>1&&(giuDai||P.da<120)?(P.doi>2?.14:.05):0};if(nD>=8){let q=0;for(const l in ti){ti[l]/=1+Math.max(0,P[l]-(l==='da'?520:140))/260;q+=ti[l]}for(const l in ti)ti[l]/=q}
  const con=!!bui;const canRuong=Math.ceil(nD*Math.min(.62,ti.thit))-(con?5:0);if(nD>=9&&ruong.length<Math.min(24,P.doi===2?Math.max(canRuong,bui?3:8):canRuong)&&P.go>=75&&co('cho'))xay('ruong');
  const ranh=D.filter(u=>!u.viec);
  for(const u of ranh)this.giao(u,this.thieu(dem,ti,nD),g,ruong,dem);
  if(!ranh.length&&T.r()<.65){let du=null,m=1.5;for(const l in dem){const q=dem[l]-ti[l]*nD;if(q>m){m=q;du=l}}if(du){const u=D.find(q=>q.vac<2&&(q.viec?.t==='lay'&&q.viec.loai===du||(du==='thit'&&q.viec?.t==='cay')));if(u)this.giao(u,this.thieu(dem,ti,nD),g,ruong,dem)}}
  for(const l of['go','vang','da'])if(P.go>=60&&dem[l]>=(l==='da'?2:3)){const Kh=T.nha.filter(b=>b.phe===p&&NHA[b.loai].nop?.includes(l));const u=D.find(q=>q.viec?.t==='lay'&&T.tn[q.viec.k]?.loai===l&&Math.min(...Kh.map(b=>T.kcHinh(q,b)))>5&&kc(q.x,q.y,T.tn[q.viec.k].x,T.tn[q.viec.k].y)<2);if(u&&xay(NOP[l],1,u.x,u.y))break}
  // cho: ban thu du, mua thu thieu; xe buon
  if(co('cho')&&T.r()<.6){for(const k of['go','thit','da'])if(P[k]>(k==='da'?750:900)&&P.vang<700){T.lenh(p,{t:'muaban',k,mua:0});break}for(const k of['thit','go'])if(P[k]<120&&P.vang>380)T.lenh(p,{t:'muaban',k,mua:1});
   const n=Xb.length+T.dangLuyen(p)*0;if(P.doi>2&&K.dan>25&&n<(K.dan>40?8:5)&&nD>K.dan*.7&&P.go>260){const b=Mq('cho').find(b=>b.tien>=1&&!b.hang.length);if(b)T.lenh(p,{t:'luyen',m:b.id,loai:'xebuon'})}}
  // doi, thap
  if(len&&T.du(p,giaD)&&chinh)T.lenh(p,{t:'lendoi',m:chinh.id});
  if(P.doi>1&&!giuDai&&Mq('thap').length<2&&P.go>200&&P.da>200){const a=Math.atan2(Mv.y-g.cy,Mv.x-g.cx)+(Mq('thap').length?-.6:.5);xay('thap',2,g.cx+Math.cos(a)*7,g.cy+Math.sin(a)*7)}
  // luyen quan
  const giuLen=len&&Q.length>=[0,0,4,10][P.doi];
  const dich={};for(const u of T.linh)if(u.phe!==p&&u.loai!=='dan')dich[u.loai]=(dich[u.loai]||0)+1;
  const c_={};for(const u of Q)c_[u.loai]=(c_[u.loai]||0)+1;const ng=(dich.ky||0)+(dich.sat||0)+(dich.lada||0),bo=(dich.kiem||0)+(dich.giao||0)+(dich.canve||0);
  const w={kiem:1.2,giao:.6+ng*.7,cung:1.1+(dich.giao||0)*.3+(dich.kiem||0)*.2,lao:.35+(dich.cung||0)*.6+(P.vang<60?.6:0),sat:P.doi===2?.9:.25+(dich.tu||0)*.5,ky:1.7+(dich.cung||0)*.4+(dich.lao||0)*.3,lada:.2+ng*.4,cungky:.9+(dich.kiem||0)*.12+(dich.canve||0)*.15,noday:(c_.noday||0)<3?.4+bo*.08+(dich.cung||0)*.04:0,xe:(c_.xe||0)<3?1:0,neda:(c_.neda||0)<(P.doi>3?4:2)?.5+(dich.cung||0)*.1+bo*.03:0,canve:1.6,maybang:(c_.maybang||0)<3?3:0};
  const giuGo=P.doi>1&&P.doi<4&&!P.len&&Q.length>=[0,0,3,8][P.doi]&&!!T.dkDoi(p)&&P.go<260&&!biDanh;
  if(T.t>K.cho*.35||T.che==='giau'||biDanh)for(const b of quanNha)if(b.tien>=1&&b.hang.length<2&&!(giuLen&&(P.thit<giaD.thit+70||P.vang<(giaD.vang||0)+40))){const l=(LUYEN[b.loai]||[]).filter(l=>w[l]>0&&(LINH[l].doi||1)<=P.doi&&!T.cam(p,l)&&!(giuGo&&T.giaL(p,l).go)).sort((x,y)=>w[y]/(1+(c_[y]||0))-w[x]/(1+(c_[x]||0)));for(const q of l)if(T.lenh(p,{t:'luyen',m:b.id,loai:q})===1){c_[q]=(c_[q]||0)+1;break}b.hen||(b.hen=this.tapKet(g))}
  // nghien cuu: uu tien kinh te, roi linh dang dong
  if(T.r()<.6&&!giuLen&&!giuGo){const C=[];for(const k in CONGNGHE){const c=CONGNGHE[k],q=c.cap[P.cn[k]];if(!q||q.doi>P.doi||!co(c.o)||c.linh&&T.cam(p,c.linh))continue;const n=c.linh?(LINH[c.linh].tau?Ht.length*.3:(c_[c.linh]||0)*.35)*(q.doi>3?1.7:1)-1:c.kt&&k!=='luoica'?3:({can:2,giap:2,ten:1.4+(c_.cung||0)*.1,ao:0,canh:-2,giaydep:.5,chan:.6,doanbuon:Xb.length?1:-2,phuong:-1,dandao:(c_.cung||0)>5?2:0,xaydung:.2,cancau:-1,luoica:Tc.length?1:-2,hoahoc:.5,sungdao:Tu.length?.2:-2,giacngo:-1,lua:(c_.canve||0)>4?1:-1})[k]??0;if(n>0)C.push([n+T.r(),k])}
   C.sort((a,b)=>b[0]-a[0]);for(const[,k]of C.slice(0,5)){const gi=T.giaCN(p,k),kt=CONGNGHE[k].kt,b=Mq(CONGNGHE[k].o).find(b=>b.tien>=1&&!b.hang.some(h=>h.loai==='cn'));if(!b||nD<11||Object.keys(gi).some(q=>P[q]<gi[q]+(kt?40:q==='vang'?60:90)))continue;if(T.lenh(p,{t:'nghiencuu',m:b.id,k})===1)break}}
  // tu si va thanh tich
  if(co('tuvien')){const tv=Mq('tuvien').find(b=>b.tien>=1),R=T.dv.filter(q=>!q.nha&&!q.giu&&!(q.kinT&&T.t-q.kinT<90));if(Tu.length+dl('tu',tv)<(R.length?2:1)&&P.vang>150&&K.dan>20)T.lenh(p,{t:'luyen',m:tv.id,loai:'tu'});
   for(const u of Tu)if(!u.viec){if(u.dv)T.nhan(u,{t:'cat',m:tv.id});else{const e=T.linh.find(v=>v.phe!==p&&v.loai!=='dan'&&!LINH[v.loai].may&&kc(v.x,v.y,u.x,u.y)<9);if(e&&u.tin>=1&&kc(u.x,u.y,g.cx,g.cy)<18){T.nhan(u,{t:'danh',m:e.id});continue}let m=null,d=1e9;for(const q of R)if(!Tu.some(w=>w.viec?.m===q.id)){const k=kc(q.x,q.y,g.cx,g.cy);if(k<d){d=k;m=q}}if(m&&!biDanh){if(u.thuDV===m.id&&T.t-(u.thuT||0)<8){m.kinT=T.t}else{u.thuDV=m.id;u.thuT=T.t;T.nhan(u,{t:'nhat',m:m.id})}}else if(kc(u.x,u.y,g.cx,g.cy)>9)T.nhan(u,{t:'di',x:g.cx,y:g.cy+3.4})}}}
  for(const u of Xb)if(!u.viec){const c=T.choLang[T.r()*2|0];T.nhan(u,{t:'buon',k:c.id})}
  // trinh sat: ngo quanh ban do luc dau
  const ts=Q.find(u=>u.loai==='sat'&&!u.viec&&!u.dich);if(ts&&T.t<200&&!biDanh){const a=T.r()*6.28,d=8+T.r()*14,x=Math.max(2,Math.min(N-2,g.cx+Math.cos(a)*d)),y=Math.max(2,Math.min(N-2,g.cy+Math.sin(a)*d));if(!T.chan[(x|0)+(y|0)*N])T.nhan(ts,{t:'di',x,y})}
  // tien danh
  for(const i of[...this.quan]){const u=T.map.get(i);if(!u||u.phe!==p)this.quan.delete(i)}
  const san=Q.filter(u=>!this.quan.has(u.id)),can=Math.min(K.dot+this.dot*5,46),gap=T.dem&&T.dem.phe!==p;
  if(gap&&san.length>5&&!biDanh||T.t>this.hen&&!biDanh&&(san.length>=can||dan>=TD-4&&san.length>8)){if(!gap||T.t-(this.gapT||-99)>30){this.dot++;this.gapT=T.t;T.bao('dot',0,0,{phe:p,n:this.dot})}this.hen=T.t+K.cho*.42;san.forEach(u=>this.quan.add(u.id))}
  if(this.quan.size&&!(this.veNha>T.t)){const s=[...this.quan].map(i=>T.map.get(i)).filter(u=>!u.viec&&!u.dich);if(s.length){let m=null,d=1e9;const cx=s[0].x,cy=s[0].y;for(const b of T.nha)if(b.phe!==p&&b.loai!=='ruong'&&b.loai!=='ben'&&!NHA[b.loai].rao){const q=kc(cx,cy,b.cx,b.cy)-(gap&&(b.loai==='kyquan'||T.dem.loai==='dv'&&b.dv.length)?99:b.loai==='chinh'?4:LUYEN[b.loai]?2:0);if(q<d){d=q;m=b}}
   if(!m){const v=T.linh.find(u=>u.phe!==p&&!u.o&&!LINH[u.loai].tau);if(v)T.lenh(p,{t:'tien',ds:s.map(u=>u.id),x:v.x,y:v.y})}
   else{d=kc(cx,cy,m.cx,m.cy);T.cH=T.cp[p];const f=T.layTruong({x0:m.x,y0:m.y,x1:m.x+m.o-1,y1:m.y+m.o-1,kin:1},'k'+m.x+','+m.y+','+(m.x+m.o-1)),kin=f[(cx|0)+(cy|0)*N]>1e8;T.cH=T.chan;
    if(kin){let r=null,e=1e9;for(const b of T.nha)if(b.phe!==p&&NHA[b.loai].rao){const q=kc(cx,cy,b.cx,b.cy)+kc(b.cx,b.cy,m.cx,m.cy)*.5;if(q<e){e=q;r=b}}if(r){m=r;d=0}}
    if(s.length>3||d<8||this.quan.size<=6)for(const u of s){const L=LINH[u.loai];if(L.goi&&this.quan.size>3||L.chiNha||d<7)T.nhan(u,{t:'danh',m:m.id});else T.nhan(u,{t:'tien',x:m.cx+T.r()*3-1.5,y:m.cy+T.r()*3-1.5})}}}}
 }
 xayBen(D){const T=this.T,p=this.p,g=T.goc[p];if(this.het.ben>T.t||!T.du(p,T.giaN(p,'ben')))return;let t=null,m=1e9;for(let y=g.y-16;y<=g.y+16;y++)for(let x=g.x-16;x<=g.x+16;x++){const d=kc(x+1.5,y+1.5,g.x,g.y);if(d<m&&T.datDuoc('ben',x,y,p)){m=d;t=[x,y]}}if(!t){this.het.ben=T.t+60;return}const u=this.tho(D,t[0],t[1]);if(u)T.lenh(p,{t:'dat',loai:'ben',x:t[0],y:t[1],ds:[u.id]});this.het.ben=T.t+40}
 bien(P,Mq,D,Tc,Ht,xay,g){const T=this.T,p=this.p,K=this.K,B=Mq('ben'),b=B.find(b=>b.tien>=1),dl=n=>b.hang.filter(h=>h.loai===n).length;if(!B.length){if(D.length>=11&&Mq('coi').length&&Mq('kho').length)xay();return}
  for(const u of Tc)if(!u.viec)T.timViec(u,'thit');if(!b)return;const mc=K.dan>40?6:K.dan>25?5:3;if(Tc.length+dl('thuyenca')<mc&&b.hang.length<2&&P.go>110&&D.length>12)T.lenh(p,{t:'luyen',m:b.id,loai:'thuyenca'});
  let dt=0,dh=0;for(const u of T.linh)if(u.phe!==p){if(u.loai==='tauchien')dt++;else if(u.loai==='tauhoa')dh++}
  const mt=Math.min(K.dan>40?10:K.dan>25?7:3,2+dt+dh+(P.doi>2?3:0));if(P.doi>1&&!P.len&&T.t>K.cho*.6&&Ht.length+dl('tauchien')+dl('tauhoa')<mt&&b.hang.length<2&&P.go>220&&P.vang>110)T.lenh(p,{t:'luyen',m:b.id,loai:P.doi>2&&dt>Ht.filter(u=>u.loai==='tauhoa').length*1.5?'tauhoa':'tauchien'});
  const ho=T.linh.find(u=>u.phe!==p&&LINH[u.loai].tau&&!LINH[u.loai].hoa&&kc(u.x,u.y,b.cx,b.cy)<13),R=Ht.filter(u=>!u.viec&&!u.dich);if(!R.length)return;
  if(ho){T.lenh(p,{t:'tien',ds:R.map(u=>u.id),x:ho.x,y:ho.y});return}
  if(Ht.length>=(this.danhBien?2:4)){this.danhBien=1;const e=R[0];let t=null,m=1e9;for(const v of T.linh)if(v.phe!==p&&LINH[v.loai].tau){const d=kc(v.x,v.y,e.x,e.y);if(d<m){m=d;t=v}}for(const v of T.nha)if(v.phe!==p&&v.loai==='ben'){const d=kc(v.cx,v.cy,e.x,e.y)-3;if(d<m){m=d;t=v}}if(t&&t.la==='nha')T.lenh(p,{t:'danh',ds:R.map(u=>u.id),m:t.id});else if(t)T.lenh(p,{t:'tien',ds:R.map(u=>u.id),x:t.x,y:t.y});else{for(const v of T.nha)if(v.phe!==p&&!NHA[v.loai].rao&&v.loai!=='ruong')for(let r=2;r<7&&!t;r++)for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=v.cx+a*r|0,y=v.cy+c*r|0;if(T.trong(x,y)&&!T.thuy[x+y*N]){t=v;break}}if(t)T.lenh(p,{t:'danh',ds:R.filter(u=>u.loai==='tauchien').map(u=>u.id),m:t.id})}}else this.danhBien=0}
 tapKet(g){const e=this.T.goc[1-this.p],a=Math.atan2(e.y-g.cy,e.x-g.cx);for(let d=6;d<11;d++){const x=g.cx+Math.cos(a)*d,y=g.cy+Math.sin(a)*d;if(!this.T.chan[(x|0)+(y|0)*N])return{x,y}}return{x:g.cx,y:g.cy+3}}
 thieu(d,ti,n){let t='thit',m=-1e9;for(const l in d){const q=ti[l]*n-d[l];if(q>m){m=q;t=l}}return t}
 giao(u,l,g,ruong,dem){const T=this.T,co_=ruong.length>2;if(l==='thit'){const b=ruong.find(b=>b.tien>=1&&(!b.chu||!T.map.get(b.chu)));const n=T.tnGan('thit',g.cx,g.cy,co_?14:32,u);let c=T.thuGan(u,g.cx,g.cy,12);for(let c0=c,q=0;!c0&&!c&&q<1;q++)for(const a of T.thu)if(a.loai==='huou'&&a.mau>0&&!(a.kinT&&T.t-a.kinT<60)&&kc(a.x,a.y,g.cx,g.cy)<(co_?18:28)){c=a;break}if(c&&T.linh.filter(w=>w.phe===this.p&&w.viec?.t==='san').length<6){T.nhan(u,{t:'san',m:c.id});dem.thit++;return}if(n&&dem.thit<(co_?7:12)){T.nhan(u,{t:'lay',k:n.x+n.y*N});dem.thit++;return}if(b){T.nhan(u,{t:'cay',m:b.id});dem.thit++;return}l=this.p<0||T.phe[this.p].doi<2||dem.go<=dem.vang*1.3?'go':'vang'}
  let t=null,m=1e9;for(const b of T.nha)if(b.phe===this.p&&NHA[b.loai].nop?.includes(l)){const n=T.tnGan(l,b.cx,b.cy,b.loai==='chinh'?16:9,u);if(n){const d=kc(n.x,n.y,b.cx,b.cy);if(d<m){m=d;t=n}}}if(!t)t=T.tnGan(l,g.cx,g.cy,45,u);if(t){T.nhan(u,{t:'lay',k:t.x+t.y*N});dem[l]++}}
 tho(D,x,y){let t=null,m=1e9;for(const u of D){if(u.viec?.t==='xay')continue;const d=kc(u.x,u.y,x,y)+(u.viec?.t==='cay'?5:0)+(u.viec?2:0);if(d<m){m=d;t=u}}return t}
 choDat(l,gx,gy,R_){const T=this.T,o=NHA[l].o,sat=l==='kho'||l==='coi'||l==='ruong',khoL=l==='kho'||l==='coi';let t=null,m=1e9;const R=R_||(khoL?5:l==='dai'||l==='chinh'?17:15);for(let y=gy-R|0;y<=gy+R;y++)for(let x=gx-R|0;x<=gx+R;x++){const d=kc(x+o/2,y+o/2,gx,gy);if(d>=m||(!sat&&d<4.6&&l!=='thap'))continue;if(!T.datDuoc(l,x,y,this.p))continue;let ok=true;if(l!=='ruong')for(let j=-1;j<=o&&ok;j++)for(let i=-1;i<=o;i++){if(i>=0&&j>=0&&i<o&&j<o)continue;const k=x+i+(y+j)*N;const n=T.oNha[k];if(n&&(!NHA[n.loai].di||!NHA[l].di)||(!khoL&&T.chan[k])){ok=false;break}}if(ok){m=d;t=[x,y]}}return t}
}
Object.assign(G,{DOI,NHIPLAM,DANTOC,QUAI,QUAICU,quaiU,nguoiU,NOP,THANG,GOI,Tran,May,LINH,NHA,LUYEN,LENDOI,CONGNGHE,heC,KHO,DANH_DAN,THU,CO,TOIDA:TD,CAO,HCN,TINH,TENT,TENTQ});
Object.defineProperty(G,'N',{get:()=>N,configurable:true});
if(typeof module!=='undefined')module.exports=G;
})(typeof window!=='undefined'?window:{});
