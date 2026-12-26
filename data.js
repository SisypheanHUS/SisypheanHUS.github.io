/* Site content — ported verbatim from the design handoff prototype.
   English only. */

const UI = {
  role: 'Applied mathematics · Hanoi',
  search: 'Search',
  homeKicker: 'Applied mathematics · alpha researcher · writes things down',
  epigraph: 'One must imagine Sisyphus happy.',
  epigraphSource: 'Albert Camus, The Myth of Sisyphus',
  readWriting: 'Read the blog',
  seeResume: 'Resume',
  nowTitle: 'What I am doing now',
  readingTitle: 'Current reading',
  readingNow: 'Reading',
  latestTitle: 'Latest writing',
  all: 'All',
  back: 'Back',
  contents: 'Contents',
  blogTitle: 'Blog',
  projectsTitle: 'Projects',
  pubsTitle: 'Publications',
  activitiesTitle: 'Academic activities',
  materialsTitle: 'Materials',
  canonTitle: 'The Western Gappy Canon',
  materialsIntro: 'I am a fan of Gappy, and I think this list of his is good, so I keep a copy of it here on my own blog. The picks and the short note under each title are his words, not mine. Except the last group, My own picks: those three are my recommendations.',
  emptyKicker: 'Reserved',
  emptyTitle: 'Nothing here yet.',
  emptyBody: 'This section is held open. Send me what belongs here and I will set it in.',
  resumeTitle: 'Resume',
  downloadPdf: 'Download PDF',
  education: 'Education',
  experience: 'Experience',
  skills: 'Skills',
  awards: 'Awards',
  aboutTitle: 'About',
  elsewhere: 'Elsewhere',
  nextTitle: 'The hill ahead',
  nextFocus: 'The stone I am pushing now',
  nextTodo: 'Waiting at the foot of the hill',
  nextDone: 'Over the top',
  nextVision: 'Vision board',
  resultsFor: 'Results for',
  results: 'results',
  noResults: 'Nothing matched. Try “alpha”, “SIS”, “Raman” or “PDE”.',
  builtWith: 'The stone goes back up tomorrow.',
  flowerCredits: 'Flower photographs',
  skipReel: 'Skip to the list',
  allPosts: 'All posts',
  hillPush: 'Hold to push the stone.',
  hillTops: 'Times you reached the top: #.',
  hillLetGo: 'You let go.',
  lockIntro: 'Bài này hơi riêng tư. Trả lời đúng hai câu hỏi thì đọc được.',
  lockDishAsk: 'Dựa trên hiểu biết của bạn về tôi, nếu phải chọn một món để ăn cả đời còn lại, tôi sẽ chọn món gì?',
  lockDishes: ['Cháo lươn', 'Bún bò Huế', 'Phở', 'Bò né'],
  lockHamletAsk: 'Tôi ở xóm mấy?',
  lockHamletNote: '(số xóm cũ, không phải bây giờ)',
  lockNext: 'Tiếp',
  lockOpen: 'Mở',
  lockWrong: 'Chưa đúng rồi. Thử lại nha.',
  lockPrivate: 'Private',
  commentsTitle: 'Comments',
  commentsEmpty: 'No comments yet. Say something.',
  commentsLoading: 'Loading…',
  commentsOffline: 'Comments could not be loaded.',
  commentName: 'Name',
  commentText: 'Your comment',
  commentSend: 'Post comment',
  commentSending: 'Posting…',
  commentFail: 'Could not post. Try again.',
  kindPost: 'Post',
  kindProject: 'Project',
  liveSite: 'Live site',
  sourceCode: 'Source',
  titles: 'titles',
  draft: 'Draft — the rest of this piece is still in my notebook. Ask me and I will finish it sooner.'
};

const NAV = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'blog', num: '02', label: 'Blog' },
  { id: 'publications', num: '03', label: 'Publications' },
  { id: 'materials', num: '04', label: 'Materials' },
  { id: 'resume', num: '05', label: 'Resume' },
  { id: 'about', num: '06', label: 'About' },
  { id: 'next', num: '07', label: 'The hill ahead' }
];

/* The hill ahead (#/next). Parts left empty are not shown.
   focus:  { title: '…', why: '…', by: '2027-03', img: 'assets/next/….jpg' }   why, by, img optional
   todo:   { title: '…', note: '…', by: '2027-03', done: true }                note, by, done optional
   vision: { img: 'assets/next/….jpg', cap: '…' } */
const NEXT = {
  focus: { title: 'Thi IELTS' },
  todo: [
    { title: 'Viết paper về Raman Framework' },
    { title: 'Đọc quyển sách còn dang dở' },
    { title: 'Đi học bắn cung' },
    { title: 'Học làm thơ' },
    { title: 'APS &amp; Uni-assist' },
    { title: 'DataTech' }
  ],
  vision: []
};

const HOME = {
  headline: 'I write down what I am still figuring out.',
  intro: 'Applied mathematics graduate in VNU-HUS, physics research at <span class="caps">IOP VAST</span>. This site is where I reflect on and criticize my own work, tell a few jokes and share whatever.',
  stats: [
    { n: 'i', label: 'im not good at math' },
    { n: 'ii', label: 'im going for a master degree in germany for mathematics (hopefully)' },
    { n: 'iii', label: 'i want to retire as soon as posible to sleep all days lmao' }
  ],
  now: [
    { role: 'Research Consultant', org: 'WorldQuant BRAIN', what: 'I use techniques such as pre-measured signal pooling (alpha pool), correlation-penalized scoring with hard prod-corr gates, bandit-style weighted sampling with decay (Efraimidis–Spirakis), closed-form local optimization instead of black-box search, and out-of-sample-only validation for capital allocation.' },
    { role: 'Research Assistant', org: 'Vietnam Academy of Science and Technology · Institute of Physics', what: 'Raman spectroscopy with Bayesian and deep-learning methods. Supervisor: Dr Vu Duong.', quip: 'If you’re reading this, professor. thank you for guiding a confused particle.' }
  ],
  reading: [
    { ref: 'Trefethen & Bau', title: 'Numerical Linear Algebra' },
    { ref: 'Boyd & Vandenberghe', title: 'Convex Optimization' },
    { ref: 'Williams', title: 'Probability with Martingales' },
    { ref: 'Wasserman', title: 'All of Statistics' },
    { ref: 'Murphy', title: 'Probabilistic Machine Learning', now: true },
    { ref: 'Cochrane', title: 'Asset Pricing' },
    { ref: 'Paleologo', title: 'The Elements of Quantitative Investing' },
    { ref: 'Xinfeng Zhou', title: 'A Practical Guide to Quantitative Finance Interviews (Green Book)' },
    { ref: 'Timothy Crack', title: 'Heard on the Street' }
  ]
};

const POSTS = [
  {
    slug: 'om-lay-nhung-gi-con-ven-nguyen', private: true, date: '2026-12-21', read: '8 min read', tags: ['life', 'diary', 'hà nội', 'tiếng việt'],
    title: 'Ôm lấy những gì còn vẹn nguyên',
    excerpt: 'Bốn giờ sáng, tàu thả tôi xuống ga Hà Nội như người ta bỏ quên một cái giỏ đệm trên sân ga.',
    body: [
      { p: '<em>21/12/2026, 4 giờ sáng, ga Hà Nội</em>' },
      { img: 'assets/ha-noi-2026/ban-do.jpg', cap: '3 giờ 09 sáng. Còn 23 km, 35 phút nữa là tới ga.' },
      { p: 'Bốn giờ sáng, tàu thả tôi xuống ga Hà Nội như người ta bỏ quên một cái giỏ đệm trên sân ga. Mười mấy tiếng từ Huế ra, tôi không ăn gì. Không phải buồn tới mức bỏ ăn, chỉ là không muốn. Vậy mà đĩa cơm rang thập cẩm trước cửa ga lại ngon tới mức tôi muốn kêu thêm đĩa nữa, kiểu như cái bụng nó đã chờ, chỉ có cái đầu là chưa chịu.' },
      { pair: [
        { img: 'assets/ha-noi-2026/ga-ha-noi.jpg', cap: 'Ga Hà Nội, gần 4 giờ sáng.' },
        { img: 'assets/ha-noi-2026/com-rang.jpg', cap: 'Cơm rang thập cẩm, thêm chút tương ớt.' }
      ] },
      { p: 'Bên lề đường, một anh tài xế đốt bếp lửa nhỏ, ngồi chồm hổm rót trà. Lửa liếm lên đỏ một khoảng sương. Tôi đứng nhìn mà thèm, thèm cái ấm, thèm luôn cái thong thả của người ta. Nhưng ai lại đi tới ngồi xuống bên bếp lửa của người lạ, rồi kể cho người ta nghe cả một mớ lòng mình. Nên tôi đứng đó, tay thọc túi quần, không muốn về nhà mà cũng chẳng biết đi đâu. Lạnh tới mức mấy ngón tay hổng chịu chui ra gõ phím, nên những dòng này tôi nói cho cái điện thoại nó ghi giùm.' },
      { p: 'Trên tàu, tôi ngồi nghĩ. Nghĩ về Huế, về mấy chuyện vừa rồi, về chuyện mình nên làm gì với chúng. Hôm qua tôi viết về Huế một lần rồi. Mà người ta đâu có nghĩ xong một chuyện chỉ bằng một lần viết. Nghĩ thêm thì thấy thêm, thấy thêm thì đành chịu thêm vài thứ.' },
      { img: 'assets/ha-noi-2026/ve-tau.jpg', cap: 'SE10, Huế – Hà Nội, toa 1, ghế 57.' },
      { p: 'Đêm thứ Sáu ở Huế, tụi tôi ăn lẩu bò, rồi ra ngồi bên sông Hương. Nói chuyện cũ, chuyện đang, chuyện chưa tới. Ngồi lâu tới mức nước sông chắc cũng thuộc giọng hai đứa. Cái bình yên đêm đó, lâu lắm rồi tôi mới gặp lại, như gặp lại người quen cũ ngoài chợ, mừng mà không dám chào lớn. Nếu được ở gần, chắc tôi sẽ dành nhiều thời gian cho người ấy lắm. Bởi những gì người ta cho tôi, chưa có món nào là xấu. Còn nếu trong mắt người ta, tôi từng làm điều gì nghe như tiêu cực, thì không phải đâu. Lòng tôi chưa từng có thứ đó.' },
      { p: 'Một năm năm tháng mới gặp lại. Đếm số lần gặp nhau thì xài chưa hết mười ngón tay. Hồi đó người ta rủ đi chơi, tôi lắc đầu. Giờ muốn gặp thì đường xa, người bận, dịp không còn. Lớn lên, có những người cứ trôi ra xa dần, mình đứng trên bờ mà nhìn thôi.' },
      { pair: [
        { img: 'assets/ha-noi-2026/nguoi-nhen.jpg', cap: 'Tranh: avacadorable.' },
        { img: 'assets/ha-noi-2026/tam-anh.jpg', cap: 'Tranh: avacadorable.' }
      ] },
      { p: 'Tôi vốn dở chuyện nói thương. Có thể lặn lội cả quãng đường dài để gặp một người, tới nơi rồi thì ngồi im, chỉ biết hưởng cái khoảnh khắc được ngồi bên cạnh. Giữ khư khư mấy thứ quý trong lòng, mà không nói thì ai biết. Chắc tôi phải kiếm một người làm mình thấy đủ yên để nói, hoặc tự tập mà nói, hoặc cứ vầy hoài, hoặc đợi ai đó hiểu giùm. Người này chắc cũng hiểu, chỉ là người ta cũng cần một cái gì đó từ phía tôi. Tại tôi chưa lớn đủ, vậy thôi.' },
      { img: 'assets/ha-noi-2026/hoang-tu-be.jpg', cap: 'Saint-Exupéry, Hoàng tử bé, bản dịch Bùi Giáng.' },
      { p: 'Rồi tôi gửi một tin nhắn. Không có hồi âm. Tôi biết vì sao. Tôi cũng biết mình hơi ích kỷ, vì mấy dòng đó chắc làm người ta khó xử. Nhưng có những câu phải nói ra cho xong, để mình có được một câu trả lời, kể cả khi câu trả lời là im lặng. Tôi đã chọn cách nói nhẹ nhất mà mình nghĩ ra. Và tôi tôn trọng cái im lặng đó, như tôn trọng một cánh cửa người ta đã khép. Chỉ là buồn. Buồn vì chắc không còn đêm nào ngồi bên sông như vậy nữa. Mai mốt tôi đi xa, ngày về còn chưa biết.' },
      { p: 'Từ chuyện đó, tôi hiểu ra một điều đáng lẽ phải hiểu lâu rồi: mình không bắt ai được, không đổi ai được. Mình chỉ có thể tôn trọng lựa chọn của người ta, và tôn trọng luôn cái con người thật của họ. Phần mình thì phải sống tỉnh hơn, đừng để cảm xúc dắt mũi đi đâu cũng theo. Mấy bữa nay tôi lại làm sai vài chuyện, tới hôm nay mới thấy. Thôi thì coi như mọi thứ đã khép lại, không ồn ào gì. Tôi mong vậy.' },
      { p: 'Biết là phải chấp nhận, phải sống tiếp. Mà biết là một chuyện, còn cảm xúc thì nó vẫn nằm đó, lì lợm như vết ố trên áo, phải đợi nhiều lần nắng mới phai. Người ta nói cảm xúc ở với tôi lâu hơn ở với người khác. Tôi cũng ngồi ngẫm về nó nhiều hơn người ta, nên cũng dễ bị nó cuốn hơn. Chưa kịp nghĩ gì, chân đã chạy mất. Phải tập giữ mình lại thôi. Mà nói chớ, dạo này sao tôi càng lúc càng giống một người từng quen. Quen ai giống nấy, đúng thiệt. Chắc lần sau phải quen ai đó thủ khoa toàn quốc hay tiến sĩ gì đó cho bớt dại. Nói giỡn vậy thôi, chớ sau mỗi người, tôi cũng khôn ra một chút. Chỉ là chưa đủ.' },
      { p: 'Vậy đó. Tôi chịu thua vài chuyện, hiểu ra vài chuyện, và tha cho mình một phần những dại khờ đã làm. Tương lai thì chưa chắc. Nhưng trước mặt còn cả đống việc: nộp bổ sung giấy tờ APS cho xong uni-assist để qua Đức, thi IELTS, dọn nhà, lên gặp thầy viết nốt bài báo, làm freelance, kiếm việc mới, học toán, và cả mấy việc còn chưa kịp nhớ ra. Lạ là lúc này nhìn đống việc đó, tôi không thấy ngán. Thấy nó đẹp, như mấy viên gạch để mình bước qua những ngày tới cho khỏi rỗng. Còn việc để làm, tức là ngày mai còn có lý do để thức dậy. Vài bữa nữa tôi dọn dẹp xong ở Hà Nội thì về nhà, ở với gia đình một hai tuần, rồi chắc lại đi đâu đó dăm ba bữa.' },
      { p: 'Trước khi thôi, tôi gửi vài lời cho mấy người.' },
      { p: '<strong>Gửi chị, người em gặp lại ở Huế.</strong> Có một điều em không dám nói trong tin nhắn, vì thấy mình không còn tư cách để nói. Nếu có chuyện gì em giúp được, chị cứ tìm em. Cách này hay cách khác, em sẽ ráng hết sức. Em đã lỡ một lần rồi. Em biết đó vốn chẳng phải phần của em, chỉ là em muốn thấy chị cười, cười thiệt lòng. Mấy lời khác, em gửi chị hết rồi.' },
      { p: 'Còn một điều, em giấu trong lòng lâu lắm rồi, chắc chỉ dám mở ra một chút ở đây thôi. Nếu được ở gần, em sẽ dành cho chị nhiều thời gian lắm. Em sẽ ở bên chị, lo cho chị, thương chị bằng hết những gì em có. Chắc em cũng sẽ cư xử khác đi nhiều. Nhưng em biết mình không ở lại được. Nên dù có lúc em bốc đồng, có lúc để lòng mình chạy xa quá, em vẫn ráng ghìm lại, và mấy lời muốn nói thì em nuốt vô. Tại em biết mình chưa làm được trọn vẹn những gì em muốn làm cho chị. Nếu chị có đọc tới đây, em chỉ mong chị biết là em đã thương chị nhiều lắm. Vậy thôi.' },
      { p: '<strong>Gửi Hiển.</strong> Cảm ơn mày mấy lời khuyên, cảm ơn mày đã đi cùng tao mấy ngày qua. Không có mày, chắc tao còn phải vấp thêm nhiều lần nữa mới tự hiểu. Ai nói gì kệ họ, tao vẫn tin mày là người tuyệt vời. Cần gì thì cứ nói, tao giúp được tới đâu tao giúp tới đó.' },
      { p: '<strong>Gửi Mạnh.</strong> Có hồi tao không ưa mày lắm, vì mày chơi game mà nói nhiều quá, nghe riết bực mình, nên tao dọn đi. Chớ ghét thì chưa bao giờ. Rồi tới lượt tao đau những cái đau giống mày, tao mới hiểu mày. Nỗi đau nào cũng giống nhau, chỉ là mỗi người đau một kiểu. Mày là người tốt, tao quý mày. Thôi đừng tự hành mình nữa, buông mấy vết thương đó xuống mà đi tiếp.' },
      { p: '<strong>Gửi chị gái.</strong> Cảm ơn chị mấy lời khuyên. Hồi trước em chưa hiểu chị bao nhiêu, giờ thì hiểu hơn một chút. Những gì em tính làm cho chị, em vẫn làm, vì chị đáng được vậy, vì chị là chị của em. Chị đâu cần làm gì hết, chỉ cần là chị của em thôi.' },
      { p: '<strong>Gửi Huy.</strong> Tới giờ tao vẫn chưa hiểu mày. Nhưng mày vui lên đi. Tao sẽ ráng đi chơi với mày nhiều hơn trong mấy tháng còn ở đây, vì tao cũng chẳng biết làm gì khác cho mày vui hơn.' },
      { p: '<strong>Và lời cuối</strong>, cho một người tôi không muốn nhắc tên, người tôi từng gọi là anh mà đâu phải anh. Giờ thì tôi cũng chẳng còn tư cách gọi vậy nữa. Em biết dạo này đời anh đang rối như nùi chỉ. Nhưng em không muốn chen vô làm nó rối thêm. Ngó lại, em không chắc sự có mặt của em có giúp được gì cho anh, hay chỉ làm mọi thứ tệ thêm. Em cũng không chắc những gì em hiểu về anh có đúng. Mà dù sao, em vẫn quý khoảng thời gian đó. Nó làm em hao mòn cả người lẫn hồn, làm em tốn không biết bao nhiêu lít nước muối, vậy mà ngó lại vẫn thấy vui. Em chưa giận ai quá một tháng bao giờ, chắc trừ bố em.' },
      { p: 'Em không cần anh làm gì hết, chỉ mong anh sống cho tử tế với mình. Anh hay ngoái lại sau lưng quá. Biết anh không ưa nghe khuyên, nhưng em cứ khuyên: xóa đi. Mấy thứ không cần giữ thì xóa sạch, rồi sống một đời mới. Em từng y như anh. Mà xóa rồi em mới thấy mình thương quá khứ hơn, vì cái gì còn sót lại trong trí nhớ mới là cái thiệt sự đáng giữ. Ngó tới trước đi anh. Tìm cái yên trong lòng mình, đừng đi tìm nó ở người khác hay trong mấy thứ anh còn cất giữ. Em giờ chẳng còn gì với anh ngoài mong anh vui. Em biết anh giỏi, mà nói thiệt, anh cũng không bình thường lắm đâu. Nhưng em hiểu mấy nỗi đau của anh. Chắc em cũng từng đi qua hết rồi, chỉ là mỗi đứa đối diện một kiểu, nên giờ thành hai người mang hai kiểu sẹo khác nhau. Lời khuyên với lời chúc của em, vậy thôi.' },
      { p: 'Nhờ một người, tôi cũng hiểu ra vài điều về thương. Thương một người đâu nhất thiết phải ở cạnh, phải thành người yêu, thì cái tình đó mới đáng trân trọng. Được ở bên nhau mà thương, chắc là cái thương hạnh phúc nhất. Nhưng còn một kiểu thương khác, lặng hơn: chỉ đứng ngó người ta vui, ủng hộ người ta làm hết những gì người ta muốn, rồi dõi theo quãng đường người ta đi. Như người đứng trên bờ ngó chiếc ghe xa dần, không kêu ghe quay lại, chỉ mong gió thuận. Còn người ta cho mình được chút gì, một bữa lẩu, một đêm ngồi bên sông, thì mình nhận lấy, hưởng cho trọn, không mong cầu thêm gì nữa. Thương vậy cũng là thương. Có khi còn thương được lâu hơn.' },
      { p: 'Còn ai đang đọc tới đây, những người tôi từng thương, đang thương và sẽ thương: mong mọi người vui và yên. Tôi không xin gì hơn. Nhớ thương mình nhiều nhiều một chút.' },
      { p: 'Giờ thì về ngủ. Ba ngày, mà thiệt ra là hai tuần lộn xộn, đủ rồi. Tôi đã đặt xuống mấy thứ nặng trên vai, cho phép mình dịu lại với chính mình, thấy ra cái gì mới thiệt sự đáng giữ, và cái gì bấy lâu mình tin mù quáng. Mai thức dậy, tôi sẽ thôi nghĩ về chúng, lo làm mấy việc đang chờ. Cứ để chúng ngủ yên trong mấy dòng này. Bữa nào muốn ngó lại, tôi biết chúng vẫn nằm đó, vẹn nguyên.' }
    ]
  },
  {
    slug: 'dung-lai-o-hue', private: true, date: '2026-12-20', read: '7 min read', tags: ['life', 'diary', 'huế', 'tiếng việt'],
    title: 'Dừng lại ở Huế',
    excerpt: 'Tới Huế, tôi dừng lại một chút, chậm lại một chút, ngó lại mình đôi điều.',
    body: [
      { p: '<em>Huế, 20/12/2026</em>' },
      { p: 'Trong lòng tôi lúc này lộn xộn như cái rổ đồ chưa kịp xếp. Tôi cũng không rõ mình đang nghĩ gì. Hai ngày vừa rồi dài lắm. Với người khác chắc nó ngắn thôi, hai ngày thì có bao nhiêu đâu, nhưng với tôi thì dài. Dài đủ để tôi lôi hết mấy dự định sắp tới ra mà ngó lại từng cái, coi mình sẽ làm chúng ra sao. Tôi thấy may vì mình đã tới đây.' },
      { img: 'assets/hue-2026/ga-hue.jpg', cap: 'Ga Huế, 18 tháng 12.' },
      { pair: [
        { img: 'assets/hue-2026/tren-tau.jpg', cap: 'Trên tàu, hai chiếc ghế trống và một đôi chân thảnh thơi.' },
        { img: 'assets/hue-2026/buoc-chan.jpg', cap: '10.444 bước, 7,13 km, trong một ngày thứ Sáu.' }
      ] },
      { p: 'Trước đó, mỗi lần nghĩ tới mấy việc định làm, tôi vẫn còn lấn cấn. Chọn hướng nào thì tôi biết sẽ làm gì với hướng đó. Cái khó là chọn hướng nào. Không biết nên gọi là may hay xui, tôi có nhiều đường quá: ở lại làm cho một công ty rất tốt, học thạc sĩ ở Viện Hàn lâm, đi nước ngoài, hay về quê sống một đời bình yên. Đường nào tôi cũng thấy tốt. Đường này có thể nhiều tiền hơn đường kia, nhưng tôi không nghĩ có đường nào hơn đường nào. Cái làm tôi chần chừ là chuyện khác: đi rồi thì mình sẽ làm gì với những thứ xảy ra sau đó, và cái gì sẽ làm mình khỏi hối hận. Tôi vẫn sống, vẫn ráng hết sức để khỏi hối hận. Vậy mà chưa lần nào tôi kiếm được một câu trả lời cho trọn. Mấy chuyện tôi đã làm, đang làm và sẽ làm, chuyện nào cũng tới một cách tình cờ, lộn xộn. Lạ là ngó lại thì chẳng có gì làm tôi hối hận thiệt sự. Có chăng là vài chuyện, mà chắc vài năm nữa ngó lại cũng hết.' },
      { pair: [
        { img: 'assets/hue-2026/truong-tien.jpg', cap: 'Cầu Trường Tiền, đổi màu liên tục, như tôi dạo này.' },
        { img: 'assets/hue-2026/den-do.jpg', cap: 'Đèn đỏ. Ai cũng phải dừng một chút.' }
      ] },
      { p: 'Đó là hồi trước. Còn dạo gần đây, tôi hối hận thiệt, vì vài chuyện mà chính cái sai của tôi để nó xảy ra. Chắc tôi phải đổi nhiều lắm, đổi cách nhìn, đổi cách đi tới một chuyện. Sống vầy hoài không được. Gần đây tôi thấy mình như bếp hết lửa. Không còn mấy hứng để làm mấy việc mình muốn, vì thấy ổn rồi, vầy là đủ rồi. Mà tôi từng thấy ổn với chuyện đó thiệt. Tôi cũng chẳng thấy gì sai, sau một quãng dài ráng sức, đổ vô đó bao nhiêu sức khỏe, thời gian, mấy mối quan hệ, mấy chuyến đi lẽ ra mình được đi. Tôi nghĩ mình cũng đáng được nghỉ chút. Có điều, nghỉ hơi quá tay, nghỉ tới mức đổi luôn cách mình làm vài thứ. Biết vậy, nên tôi biết không thể cứ để vầy mãi. Phải làm tốt hơn, cho mấy chuyện đang tới. Chắc tới lúc phải lớn thiệt rồi. Tỉnh táo hơn, và chịu trách nhiệm cho đàng hoàng với mấy quyết định của mình.' },
      { img: 'assets/hue-2026/bui-giang.jpg', cap: 'Bùi Giáng. Ảnh: Tia Sáng, bài của Võ Anh Vũ.' },
      { p: 'Sắp tới, tôi sẽ nghiêm túc hơn với mấy dự định riêng: học tiếng Đức, học tiếng Anh, học toán. Ngồi xuống mà làm thiệt, chớ không phải nghĩ cho có. Chắc tôi cũng sẽ đi nhiều hơn: đi trekking, leo núi, thử mấy thứ mình tò mò từ lâu như bắn cung, kiếm đạo, bắn súng. Mấy thứ đó tôi chưa bao giờ cho phép mình đụng tới, vì có một phần trong tôi thấy mình chưa xứng. Thấy mình ráng còn chưa đủ.' },
      { pair: [
        { img: 'assets/hue-2026/tha-luoi.jpg', cap: 'Người thả lưới trên sông Hương, giữa những vệt đèn.' },
        { img: 'assets/hue-2026/duong-pho.jpg', cap: 'Biểu diễn đường phố, một chiếc mũ và vài khán giả.' }
      ] },
      { p: 'Tôi cũng sẽ nghĩ kỹ hơn về những ngày ở Đức, và xa hơn chút nữa. Ở đó làm gì thì tôi biết chớ. Học thạc sĩ. Trong lúc học thì kiếm một chân working student, kiểu vừa học vừa thực tập để có tiền. Không thì làm trợ giảng cho giáo sư, hay làm tạp vụ cũng được. Tôi tin mình kiếm được việc. Hai năm sau, nếu được, tôi học lên tiến sĩ. Dĩ nhiên hai năm là đủ để mọi thứ đổi khác nhiều, nhưng tôi thấy vậy cũng là khôn. Tôi có thể xin việc rồi ở lại lấy quốc tịch, qua một nước khác ở châu Âu học tiến sĩ, hoặc về Việt Nam. Đường thì nhiều. Có điều đường nào cũng quy về một chỗ: mình nghiêm túc với nó tới đâu. Nói thiệt, hướng tôi thấy chắc ăn nhất là làm actuary ở mấy ngân hàng bên Đức, vì tôi tính học toán kinh tế. Coi như đó là con đường yên ổn nhất mà tôi có thể chọn lúc này. Mà đời thì đổi hoài, nên tôi để nó trôi. Chỉ cần sửa soạn hành trang cho đủ, để cơ hội nào tới thì mình còn kịp chụp. Tôi tin rồi sẽ ổn, với những người đang ở cạnh tôi lúc này, và với những gì tôi đang có trong mình.' },
      { img: 'assets/hue-2026/ca-phe.jpg', cap: 'Quán cà phê bên kia hàng rào, nhìn từ phía tối.' },
      { p: 'Tới Huế, tôi dừng lại một chút, chậm lại một chút, ngó lại mình đôi điều. Chuyến đi như cho tôi một hơi thở, để lượm lại từng mảnh suy nghĩ rơi vãi khắp nơi mà mình không hay. Mấy điều đã ngộ ra từ trước, tôi cũng gom về, biến thành của mình. Tôi thấy ra vài thứ thiệt sự quan trọng: mấy con người, mấy lựa chọn mà mình phải nghĩ tới nghiêm túc hơn, có trách nhiệm hơn. Tôi nhận ra bấy lâu nay mình thu mình trong cái vỏ lâu quá. Ở trong đó ấm thì có ấm, mà cũng vì vậy tôi lỡ nhiều thứ, lớn chậm hơn người ta. Nhưng lúc này, tôi đang tin, tin một cách sáng sủa, vào mấy chuyện sắp tới.' },
      { pair: [
        { img: 'assets/hue-2026/ven-song.jpg', cap: 'Một tối ven sông. Có người ngồi một mình, cúi xuống trang giấy.' },
        { img: 'assets/hue-2026/bai-co.jpg', cap: 'Bãi cỏ ven sông, tối 18 tháng 12.' }
      ] },
      { pair: [
        { img: 'assets/hue-2026/bo-con.jpg', cap: 'KOI Thé, một chỗ mà tôi từng đến với một người rất quan trọng.' },
        { img: 'assets/hue-2026/pamed.jpg', cap: 'Nơi chị ấy từng làm việc.' }
      ] },
      { img: 'assets/hue-2026/cong-truong.jpg', cap: 'Guess why I’m here.' },
      { p: 'Ngay trước khi ngồi viết mấy dòng này, tôi vừa sửa xong bản thảo bài báo theo nhận xét của phản biện. Tôi cũng đã đặt được một phòng trọ mới, chỗ mà tôi nghĩ hợp hơn với mấy dự định sắp tới. Về Hà Nội, tôi sẽ thưa với cô chủ nhà rồi dọn đi. Lên Viện Hàn lâm gặp thầy, viết tiếp bài báo đang dang dở. Quay lại phòng gym, lo cho cái thân mình nhiều hơn. Có người bạn từng nói tôi nên tập thương mình, tập thấy đủ từ trong lòng thay vì đi kiếm nó ở người khác. Chắc học nấu ăn cũng là một cách. Đó là một thứ hay mà tôi bỏ lỡ. Nói vậy chớ tôi biết nấu, chỉ là chưa ngon lắm.' },
      { img: 'assets/hue-2026/sala.jpg', cap: 'Bữa trưa ở quán chay Sala, cạnh hồ nước.' },
      { pair: [
        { img: 'assets/hue-2026/mon-chien.jpg', cap: 'Tàu hũ non chiên xù.' },
        { img: 'assets/hue-2026/goi-nam.jpg', cap: 'Gỏi nấm, bánh tráng mè.' }
      ] },
      { p: 'Sắp tới tôi sẽ ở chung với Mạnh. Dạo này chẳng hiểu sao hai đứa nói chuyện với nhau hoài. Tôi quý nó hơn bao giờ hết. Bữa trước đi chơi với chị, tôi được thử bắn cung, thích lắm. Về Hà Nội chắc tôi kiếm chỗ tập. Chắc vui. Còn dang dở nhiều thứ thiệt, mà cũng còn nhiều thứ để ngóng. Tôi mong chín tháng còn lại ở Việt Nam được trọn, và mình dành được nhiều thời gian nhất cho những người mình thương.' },
      { p: 'Tôi ra Huế để gặp một người lâu lắm rồi chưa gặp, mà rất muốn gặp. Coi bộ cuộc gặp không suôn sẻ mấy. Nhưng tôi mong chị cũng có một ngày đi chơi vui với tôi. Gặp được chị, tôi yên lòng phần nào về mấy thứ còn ngổn ngang trong mình. Tôi mong chị luôn bình an, vui, khỏe, có thật nhiều hạnh phúc, gặp thật nhiều may. Tôi cũng mong chị biết lo cho mình hơn, giữ sức khỏe hơn. Tôi nghĩ chị cũng đang làm vậy, chỉ là chưa được tốt lắm, ít ra là nhìn từ phía tôi. Tôi mong trong lúc chị đi kiếm những thứ mình muốn, mình mơ, chị đừng quên ngó lại mình một chút. Tôi muốn gửi chừng đó thôi. Bình an nha chị.' },
      { img: 'assets/hue-2026/mu-bao-hiem.jpg', cap: 'Chị ấy đây nè.' },
      { p: 'Bữa nay vậy thôi. Cảm ơn Huế, và cảm ơn một người cũng ở Huế, đã giúp tôi thấy ra mấy điều này. Em cảm ơn.' },
      { pair: [
        { img: 'assets/hue-2026/meo.jpg', cap: 'Lúc gặp con mèo này, chị ấy bảo: “Ê, con mèo này hiền lắm, bế nó đi.” Rồi chị ấy nghịch, nó chạy đi mất. Chạy đi đâu rồi thì tôi không nhớ lắm.' },
        { img: 'assets/hue-2026/cho.jpg', cap: 'Bạn nhỏ đi ngang qua, 18 tháng 12.' }
      ] }
    ]
  },
  {
    slug: 'tu-hang-ghe-cuoi-cung', private: true, date: '2026-09-10', read: '3 min read', tags: ['life', 'essay', 'tiếng việt'],
    title: 'Từ hàng ghế cuối cùng',
    excerpt: 'Hàng ghế cuối cùng, về bản chất, là một hàng ghế không được mấy ai chọn. Ấy vậy mà nó cũng có cho riêng mình vài ưu điểm mà ít người để ý.',
    body: [
      { p: 'Hàng ghế cuối cùng, về bản chất, là một hàng ghế không được mấy ai chọn. Họa hoằn lắm, chỉ những kẻ không đặt được vé sớm mới phải ngó tới nó. Trong rạp chiếu phim, nó cách xa màn hình nhất; trên máy bay, nó gần khoang vệ sinh; trên xe giường nằm hay tàu hỏa, nó thường chật chội, xóc nảy và chẳng có lấy bao nhiêu chỗ để mà trở mình.' },
      { p: 'Ấy vậy mà hàng ghế cuối cũng có cho riêng mình vài ưu điểm mà ít người để ý, có lẽ bởi người ta đã quá chú tâm vào những điều khó chịu của nó mà quên mất rằng cái gì bị bỏ qua cũng thường có một vẻ đẹp riêng.' },
      { p: 'Một cái nhìn bao quát hơn trong rạp phim, một sự riêng tư ít có ở phương tiện công cộng, nơi vốn chỉ để dành cho những ánh mắt phán xét, những cái nhìn vụn vặt vào cuối ngày, khi người ta vốn chỉ đủ sức nhìn nhau một chút, phán xét nhau một chút, rồi ai về nhà nấy.' },
      { p: 'Còn với tôi, hàng ghế cuối đôi lúc lại là lựa chọn ưu tiên. Không phải vì tôi có một thú vui nào với những chỗ ngồi tệ nhất, mà đơn giản vì tôi có vài kỷ niệm đặc biệt với nó.' },
      { p: 'Nếu một ngày nào đó tôi lại ngồi ở cuối một chuyến bay, có lẽ tôi sẽ ngửi thấy mùi khí lạnh đặc trưng của khoang hành khách. Một thứ mùi rất khó tả, nhưng kỳ lạ thay, lại có thể kéo tôi chạm vào những vùng ký ức đã ngủ rất sâu. Có những chuyện trí nhớ đã quên, nhưng cái mũi thì hình như vẫn còn nhớ. Chỉ cần một mùi hương đúng lúc, một căn phòng đã biến mất từ lâu bỗng nhiên trở lại, cùng với những người mà tôi tưởng mình đã thôi nghĩ đến.' },
      { p: 'Có lẽ cũng vì thế mà tôi không còn thấy phiền khi mình là một hàng ghế cuối.' },
      { p: 'Tôi ắt hẳn không phải lựa chọn ưu tiên hàng đầu của hầu hết mọi người, nếu xét đến nhiều thứ. Tất nhiên, tôi vẫn có một vài năng lực mà tôi tin mình vượt trội hơn phần đông nhân loại. Cợt nhả chẳng hạn. Một kỹ năng tuy chưa chắc đem lại nhiều lợi ích trong cuộc sống, nhưng ít nhất cũng giúp tôi tồn tại được đến ngày hôm nay.' },
      { p: 'Âu cũng là như thế.' },
      { p: 'Tôi luôn nghĩ rằng bất kỳ một ai đó, dù có tự thấy mình xấu xí, khó chịu, hằn học, cọc cằn, đau khổ, uất ức hay đau đớn đến đâu, nếu ta chịu dành đủ thời gian ở cạnh họ, trải qua đủ nhiều thăng trầm cùng họ, rồi sớm muộn ta cũng sẽ thấy được những điểm tinh tế, khác thường mà chỉ riêng họ có.' },
      { p: 'Việc ta có yêu những điều ấy hay không, dĩ nhiên, vẫn còn tùy vào trải nghiệm của mỗi người.' },
      { p: 'Nhưng tôi nghĩ, đôi khi chỉ riêng việc ta chịu ngồi xuống đủ lâu để nhận ra cái đẹp trong một ai đó, cũng đã là một việc đáng để sống rồi.' },
      { p: 'Có lẽ hàng ghế cuối cũng vậy.' },
      { p: 'Nó vẫn ở đó, chẳng được mấy ai chọn. Chỉ là nếu có một người nào đó chịu ngồi xuống, ngồi đủ lâu, thì biết đâu đến một lúc nào đó, họ sẽ nhận ra: chỗ này thật ra cũng chẳng tệ, nhỉ. Hì.' },
      { p: 'Tứn' },
      { img: 'assets/back-row.png', cap: '' }
    ]
  },
  {
    slug: 'hcm-physics-summer-school-2026', date: '2026-08-14', read: '3 min read', tags: ['physics', 'summer school', 'ho chi minh city', 'photos'],
    title: 'Ho Chi Minh City, for a physics summer school',
    excerpt: 'A week at the Summer School in Mathematical Physics 2026, VNUHCM University of Science with VIASM: lectures in the morning, the city in the afternoon. In photos.',
    body: [
      { p: 'A week in Ho Chi Minh City, 10–14 August 2026, for the Summer School in Mathematical Physics at VNUHCM University of Science, run with VIASM. Lectures in the morning, the city in the afternoon. Photos and captions only; the notes stayed in the notebook.' },
      { img: 'assets/hcm-summer-2026/banner.jpg', cap: 'Summer School in Mathematical Physics 2026, at the University of Science. The banner survived the rain.' },
      { img: 'assets/hcm-summer-2026/lecture-shock-curves.jpg', cap: 'Shock curves: solving the Rankine–Hugoniot equations. Conservation laws, first morning.' },
      { img: 'assets/hcm-summer-2026/talk-hoshiya.jpg', cap: 'Akitoshi Hoshiya (University of Tokyo) on Schrödinger operators with negative Coulomb-like potentials, joint work with Kouichi Taira. 13 August.' },
      { img: 'assets/hcm-summer-2026/canteen-cat.jpg', cap: 'The canteen, and its cat, between lectures.' },
      { pair: [
        { img: 'assets/hcm-summer-2026/hu-tieu.jpg', cap: 'Prawn noodle soup, the first lunch.' },
        { img: 'assets/hcm-summer-2026/fish-soup.jpg', cap: 'Prawn soup again, this time with herbs and a bowl of greens on the side.' }
      ] },
      { pair: [
        { img: 'assets/hcm-summer-2026/rice-plate.jpg', cap: 'Rice, an omelette, stewed pork and vegetables.' },
        { img: 'assets/hcm-summer-2026/noodles-quail-egg.jpg', cap: 'Noodles with pork and a quail egg, on the blue plastic table every canteen in the country owns.' }
      ] },
      { img: 'assets/hcm-summer-2026/spring-rolls-dessert.jpg', cap: 'Fried spring rolls and a coconut dessert. Not from the canteen.' },
      { img: 'assets/hcm-summer-2026/independence-palace.jpg', cap: 'Independence Palace, from the gate, at closing time.' },
      { img: 'assets/hcm-summer-2026/central-post-office.jpg', cap: 'Inside the Central Post Office: the old map of Saigon and its surroundings, and everyone photographing it.' },
      { img: 'assets/hcm-summer-2026/war-remnants-museum.jpg', cap: 'The War Remnants Museum.' },
      { img: 'assets/hcm-summer-2026/museum-beheiren.jpg', cap: 'Beheiren — the Japanese Citizens’ League for Peace in Vietnam — its banner on the wall.' },
      { img: 'assets/hcm-summer-2026/museum-protests.jpg', cap: 'Photographs of the anti-war movement abroad.' },
      { img: 'assets/hcm-summer-2026/museum-plain-dealer.jpg', cap: 'The Cleveland Plain Dealer, 1969: the first photographs of Mỹ Lai.' },
      { img: 'assets/hcm-summer-2026/museum-paris-room.jpg', cap: 'The room on the Paris negotiations.' },
      { img: 'assets/hcm-summer-2026/museum-longest-negotiation.jpg', cap: '“The longest peace negotiation in history.” Nguyễn Thị Bình’s words above the photographs from Paris.' },
      { img: 'assets/hcm-summer-2026/museum-ao-dai.jpg', cap: 'An áo dài in a glass case, in the room on the Paris talks.' },
      { img: 'assets/hcm-summer-2026/museum-mother.jpg', cap: '“Mother”, a sculpture made of bomb and shell fragments, by Nguyễn Hoàng Huy of Tây Ninh.' },
      { img: 'assets/hcm-summer-2026/museum-bullets.jpg', cap: 'Bullets and shells, arranged like specimens.' },
      { img: 'assets/hcm-summer-2026/certificate.jpg', cap: 'Certificate of completion, 14 August 2026. Signed, stamped, folded once in a backpack.' }
    ]
  },
  {
    slug: 'nhat-nac-thien-kim', archived: true, date: '2026-05-29', read: '1 min read', tags: ['poetry', 'tiếng việt'],
    title: 'Nhất nặc thiên kim',
    excerpt: 'Ai buôn nỗi nhớ nỗi lòng / Ai mua ai bán, người mong kẻ cần',
    body: [
      { p: 'Ai buôn nỗi nhớ nỗi lòng<br>Ai mua ai bán, người mong kẻ cần<br>Ai đong ai đếm xa gần<br>Trăm cân một kiếp, nghìn cân một đời.' },
      { p: 'Nhớ thương nào dễ rao mời<br>Bán mua sao được một lời thủy chung<br>Tình kia gói trọn vô cùng<br>Đem cân chợ nhớ, muôn trùng cách xa.' },
      { p: 'Người đi để lại mình ta<br>Ôm sầu cân mãi, ngày qua tháng dài<br>Tình sâu nghĩa nặng chẳng phai<br>Nghìn cân gánh nặng vì ai trọn đời.' },
      { p: '- Tứn' }
    ]
  },
  {
    slug: 'tong-hop-tho-vo-van', private: true, date: '2025-12-14', read: '2 min read', tags: ['poetry', 'tiếng việt'],
    title: 'Tổng hợp thơ vớ vẩn',
    excerpt: 'Vẫn góc phòng, vẫn anh và cây viết, / Xuân sang rồi, anh ngỡ ái tình vơi',
    body: [
      { h: 'Năm ấy', id: 'nam-ay' },
      { p: 'Vẫn góc phòng, vẫn anh và cây viết,<br>Xuân sang rồi, anh ngỡ ái tình vơi<br>Chuyện xưa tưởng đã ngủ, luân hồi<br>Em vẫn thở, và vẫn cười, vẫn nói.' },
      { p: 'Xuân lại tới, lòng anh dần đã tỏ,<br>Lời chưa ngỏ anh thấy hãy còn vương<br>Gió xuân thoảng, tiếng cười em trong gió<br>Ai ngờ xuân cũng hóa tang thương.' },
      { p: '- Tứn' },
      { h: 'Vọng vũ', id: 'vong-vu' },
      { p: 'Ngày đầu gặp em, mưa giăng tới,<br>Một thoáng tim nghiêng, nắng vỡ trời.<br>Tưởng chuyện như mây tan cuối hạ,<br>Mà hồn còn vang bóng ai cười.' },
      { p: 'Nhìn mắt em, tôi ngỡ hạ vừa tới,<br>Nào hay thu khẽ gọi đông rơi.<br>Chuyện xưa cũ, người đã không buồn kể,<br>Tôi vẫn ngồi đây — ngóng mưa rơi.' },
      { p: '- Tứn' },
      { h: 'Em thấy gì trong mắt tôi', id: 'em-thay-gi-trong-mat-toi' },
      { p: 'Em thấy gì trong mắt tôi —<br>Giảng đường sương sớm, ghế còn đôi.<br>Trang vở nghiêng nghiêng tên người viết,<br>Chữ Mến còn vương một góc trời.' },
      { p: 'Chiều rụng nắng tàn bên khóm cúc,<br>Lối về gió quét lá bay rơi.<br>Tôi đứng ngẩn ngơ nhìn khung cửa,<br>Ngỡ như ai gọi giữa mưa phơi.' },
      { p: '- Tứn' },
      { h: 'Museum of Failure', id: 'museum-of-failure' },
      { p: 'I look at myself and find nothing<br>It\'s like a part of me was dying<br>Trying hard, did everything I could<br>What\'s left is just a splash of trying' },
      { p: '- Tứn' },
      { note: 'Đa số thời điểm thì mình cũng chẳng nhận thức được mình đang làm gì, mà về cơ bản cũng chẳng quan tâm nó cho lắm, vì cũng giải quyết được gì.<br><br>Cơ mà những lúc não rỗi hơi thì sẽ chợt nhận ra mình đang sống. Ngoài kia có hàng tỷ người cũng đang sống giống mình, mỗi người có một ước mơ, kế hoạch, hoài bão giống mình. Tự nhiên thấy thế giới to lớn hẳn, cơ mà thấy cũng dở hơi không kém: thế giới nhiều người như thế, lớn như thế, thế mà bằng cách thần kỳ nào đấy, hầu hết mọi người vẫn chẳng tìm được cách tìm được một nửa để bên nhau.<br><br>Nói chung là dở hơi. Thế giới này dở hơi thật.' },
      { h: 'Đông chí', id: 'dong-chi' },
      { p: 'Em bước tới cùng mưa rào mùa hạ<br>Chân dạo bước trên đường nhỏ có hoa<br>Tiếng chân nhịp cùng mưa rơi rộn rã<br>Rộn cả đời, rộn cả trái tim ta<br>Để rồi khi cơn mưa vừa qua<br>Em hỏi tôi: "Tình này liệu có giả?"<br>Tôi bảo là: "Tình chả phải hôm qua.<br>Nếu có thể, xin một ngàn năm nữa<br>Nửa yêu em, nửa viết hết tình ta."' },
      { p: '- Tứn' }
    ]
  },
  {
    slug: 'van-toc-roi-cua-la-hoa-anh-dao', private: true, date: '2025-12-06', read: '1 min read', tags: ['life', 'film', 'tiếng việt'],
    title: 'Vận tốc rơi của lá hoa anh đào',
    excerpt: '5cm/s is not just the falling speed of cherry blossoms, but the speed at which we quietly walked past each other and lost the warmest feelings of love.',
    body: [
      { img: 'assets/byosoku5-title.jpeg', cap: '秒速5センチメートル — a chain of short stories about their distance.' },
      { p: '5cm/s is not just the falling speed of cherry blossoms, but the speed at which we quietly walked past each other and lost the warmest feelings of love.' },
      { img: 'assets/byosoku5-park.jpeg', cap: '“This place is not a park, it is more like a small forest.”' },
      { pair: [{ img: 'assets/byosoku5-stove.jpeg', cap: 'A waiting room, a stove, a night that would not end' }, { img: 'assets/byosoku5-cherry.jpeg', cap: 'Under the cherry tree' }] },
      { img: 'assets/byosoku5-sunset.jpeg', cap: 'Where the rocket went' },
      { p: '“At what speed must I live to be able to see you again?” — Takaki' }
    ]
  },
  {
    slug: 'mi-tom-hao-hao', private: true, date: '2025-11-28', read: '2 min read', tags: ['life', 'essay', 'tiếng việt'],
    title: 'Mì tôm Hảo Hảo',
    excerpt: 'Tôi vẫn luôn tự hỏi xem mình nên làm gì với cái tương lai mịt mù phía trước, nên cố trở thành ai trong cái xã hội đã dư thừa gần như mọi thứ.',
    body: [
      { p: 'Tôi vẫn luôn tự hỏi xem mình nên làm gì với cái tương lai mịt mù phía trước, nên cố trở thành ai trong cái xã hội đã dư thừa gần như mọi thứ, từ đồ ăn, công việc, đến cả những vai trò nhìn phát biết ngay là chẳng ai cần. Người ta thì giành nhau để trở thành phiên bản tốt nhất của chính họ, còn tôi thì vẫn luôn loay hoay xem bản thân liệu có nên cố… trở thành cái gì đó tử tế hơn cái hiện tại hay cứ để vậy cho rồi. Nhưng càng nghĩ thì càng thấy câu hỏi ấy trông quan trọng vậy thôi chứ về bản chất thì khá vô nghĩa. Việc hỏi nên làm gì ở tuổi 22 nghe giống kiểu hỏi “nên mua đôi dép màu gì để thay đổi cuộc đời”, về cơ bản là không có ý nghĩa, dù có, cũng chả thay đổi cái gì.' },
      { p: 'Tôi vẫn chưa có câu trả lời cho cái cái câu hỏi rối ren kia, và thú thật là tôi cũng không chắc mình có muốn tìm nữa hay không. Nhưng tôi nghĩ, nếu đến lúc đóng nắp đời mình lại, tôi vẫn còn ngồi ăn bún bò Huế với cái vẻ như thể đó là khám phá ẩm thực của nhân loại, đọc vài cuốn sách ngớ ngẩn đến mức chính tác giả chắc cũng quên họ từng viết chúng, chăm chỉ học những thứ mà tôi biết 200% là không áp dụng được vào đâu, rồi âm thầm thích một người mà khả năng cao là… thích kiểu cho vui, thì cũng coi như tôi đã sống được như “tôi” hết cái đời này.' },
      { p: 'Và nghĩ qua nghĩ lại, tôi cũng chẳng có nhiều thứ để khoe. Tôi không có thành tựu gì vĩ đại, cũng không có một hành trình truyền cảm hứng, và tất nhiên là không có một sự nghiệp sáng chói nào cả. Tôi chỉ có một đống chuyện lặt vặt, vài sở thích kỳ cục, một chút cố chấp vô lý và vô số lần tự dằn vặt xem mình có nên làm lại cuộc đời từ thứ Hai tuần sau. Nhưng nếu gom hết lại thành một gói, chắc nó vẫn ngang tầm một gói Hảo Hảo tôm chua cay, rẻ nhưng vẫn đủ vị.' },
      { p: 'Tôi đã là “tôi” trong cả cuộc đời... và với tất cả sự tầm thường dễ thương đó, chắc cũng đủ để gọi là ổn.' },
      { img: 'assets/mirror-nara.jpeg', cap: '' }
    ]
  },
  {
    slug: 'icarus', private: true, date: '2025-11-16', read: '1 min read', tags: ['life', 'diary'],
    title: 'Icarus',
    excerpt: 'I want to know what\'s inside Icarus\'s head when he starts to fall off the sky.',
    body: [
      { p: 'I want to know what\'s inside Icarus\'s head when he starts to fall off the sky. Does he regret it, or does he just feel disappointed, cause he can\'t reach just a little higher?' },
      { p: 'That\'s question I think most human should ask before they decide to do something big, to pursue something that matters, to them.' },
      { p: 'It\'s not about the worthiness of the subject, like: does it important? Does it consider as a "higher level of mind"? That\'s all b.s. to me.' },
      { p: 'In the end, people should just care about themself and their own answer to that question.' },
      { p: 'At least, that\'s what inside my head. So do I 50 years later.' },
      { img: 'assets/tromso-reading-room.png', cap: '' }
    ]
  },
  {
    slug: 'singapore-iqc-2025', date: '2025-09-24', read: '3 min read', tags: ['singapore', 'IQC', 'quant', 'photos'],
    title: 'Singapore, for the IQC 2025 Global Final',
    excerpt: 'The WorldQuant International Quant Championship 2025 Global Final, as one of twelve Research Consultants invited and the only one from Vietnam. In photos, mostly of food.',
    body: [
      { p: 'Singapore, end of September 2025, for the WorldQuant International Quant Championship Global Final — invited as one of twelve Research Consultants, the only one from Vietnam. I never wrote the notes I promised, so here are the photos instead. A lot of them are food.' },
      { img: 'assets/iqc-2025/changi-f1.jpg', cap: 'Changi. The first thing Singapore shows you is a Formula 1 car parked in a whisky shop.' },
      { img: 'assets/iqc-2025/room.jpg', cap: 'The room at the JW Marriott South Beach. The desk got more use than the bed.' },
      { img: 'assets/iqc-2025/turndown-note.jpg', cap: 'Turndown note and a chocolate. The chocolate did not survive the photo.' },
      { img: 'assets/iqc-2025/window-skyline.jpg', cap: 'From the window: the Pan Pacific, the Singapore Flyer, and Marina Bay Sands at the edge of the frame.' },
      { img: 'assets/iqc-2025/flow18-breakfast.jpg', cap: 'Breakfast at Flow 18, up on the roof, before the first session.' },
      { pair: [
        { img: 'assets/iqc-2025/breakfast-bacon.jpg', cap: 'Breakfast, morning one.' },
        { img: 'assets/iqc-2025/breakfast-pastry.jpg', cap: 'Breakfast, morning two. Same plate, different pastry.' }
      ] },
      { img: 'assets/iqc-2025/becoming-titans.jpg', cap: '“Becoming Titans” at the door of the Global Final.' },
      { img: 'assets/iqc-2025/judges.jpg', cap: 'Meet the judges: Igor Tulchinsky and the WorldQuant leadership.' },
      { img: 'assets/iqc-2025/research-consultants.jpg', cap: 'The twelve Research Consultants invited to the final. Top row, far right: Hanoi University of Science, Vietnam.' },
      { img: 'assets/iqc-2025/press-wall.jpg', cap: 'The press wall. Someone asked questions on camera and I answered them in a suit.' },
      { img: 'assets/iqc-2025/lift-mirror.jpg', cap: 'Lift mirror, same suit, day one.' },
      { img: 'assets/iqc-2025/delegates.jpg', cap: 'The delegates, between sessions.' },
      { img: 'assets/iqc-2025/magic-show.jpg', cap: 'Evening entertainment: a card magician, hands ten metres wide on the screen.' },
      { img: 'assets/iqc-2025/dinner-menu.jpg', cap: 'Welcome dinner menu, Grand Ballroom, 29 September 2025.' },
      { pair: [
        { img: 'assets/iqc-2025/dinner-soup.jpg', cap: 'Cannellini white bean soup, under the blue light.' },
        { img: 'assets/iqc-2025/dinner-soup-table.jpg', cap: 'The same soup, the same blue.' }
      ] },
      { img: 'assets/iqc-2025/dinner-scallop.jpg', cap: 'Marinated Hokkaido scallop crudo.' },
      { img: 'assets/iqc-2025/dinner-chicken.jpg', cap: 'Corn-fed baby spring chicken, potato gratin.' },
      { img: 'assets/iqc-2025/lunch-mussels.jpg', cap: 'Lunch, another day: mussels in squid ink.' },
      { img: 'assets/iqc-2025/prawn-curry.jpg', cap: 'Prawn curry with rice.' },
      { img: 'assets/iqc-2025/fish-rice.jpg', cap: 'Fish, greens, fried rice.' },
      { img: 'assets/iqc-2025/hotel-restaurant.jpg', cap: 'The hotel restaurant in the morning, before it filled up.' },
      { img: 'assets/iqc-2025/pho-airport.jpg', cap: 'Last meal before flying home: a bowl of pho, of all things.' },
      { img: 'assets/iqc-2025/coming-home.jpg', cap: 'Han Meilin’s “Coming Home” at Changi. A fitting name for the last photo.' }
    ]
  },
  {
    slug: 'nara', date: '2025-08-04', read: '11 min read', tags: ['nara', 'math biology', 'life'],
    title: 'One month in Nara',
    excerpt: 'Population dynamics in the morning, deer in the afternoon, and a birthday spent watching a film about a girl who does not exist.',
    body: [
      { img: 'assets/ps-09.jpeg', cap: 'Nara Women’s University, morning' },
      { pair: [{ img: 'assets/ps-08.jpeg', cap: 'The way in' }, { img: 'assets/ps-05.jpeg', cap: 'Club noticeboard' }] },
      { h: 'The mathematics', id: 'nara-math' },
      { math: '$$\\frac{dN}{dt} = f(N)\\,N$$' },
      { img: 'assets/lecture.jpeg', cap: 'Non-spatial models, day one' },
      { math: '$$N(t) = \\frac{N_0 K}{N_0 + (K - N_0)e^{-\\lambda t}}$$' },
      { img: 'assets/notes.jpeg', cap: 'Separating variables, badly, in a spiral notebook' },
      { img: 'assets/lecture-ugm.jpeg', cap: 'Pest, infected pest, predator — Fajar Adi Kusumo, UGM' },
      { h: 'The deer are not impressed', id: 'nara-deer' },
      { img: 'assets/deer.jpeg', cap: 'Behind the buildings' },
      { pair: [{ img: 'assets/ps-07.jpeg', cap: 'Benches, library, one deer' }, { img: 'assets/canteen.jpeg', cap: 'Canteen lunch, most days' }] },
      { img: 'assets/nara-teishoku.jpeg', cap: 'Grilled mackerel set, the other days' },
      { h: 'August 4th', id: 'nara-birthday' },
      { pair: [{ img: 'assets/lily-chou-chou.jpeg', cap: 'All About Lily Chou-Chou (1of2001)' }, { img: 'assets/birthday-gift.jpeg', cap: 'Second-hand, 中古, mine' }] },
      { h: 'Walking, mostly alone', id: 'nara-walking' },
      { pair: [{ img: 'assets/ps-06.jpeg', cap: 'Garden, campus edge' }, { img: 'assets/ps-04.jpeg', cap: 'A shrine between apartment blocks' }] },
      { pair: [{ img: 'assets/ps-01.jpeg', cap: 'Vending machines' }, { img: 'assets/ps-02.jpeg', cap: 'Shop window, late light' }] },
      { pair: [{ img: 'assets/ps-00.jpeg', cap: 'Nara station, east exit' }, { img: 'assets/ps-03.jpeg', cap: 'Headlights, out of focus' }] },
      { pair: [{ img: 'assets/nara-tokae.jpeg', cap: 'Tōkae, lanterns along the pond' }, { img: 'assets/nara-yukata.jpeg', cap: 'Yukata, on the way home' }] },
      { h: 'Weekends: Osaka', id: 'nara-osaka' },
      { pair: [{ img: 'assets/osaka-dai.jpeg', cap: 'Osaka' }, { img: 'assets/masks.jpeg', cap: 'Kitsune masks, souvenir shop' }] },
      { img: 'assets/aquarium-2.jpeg', cap: 'Moon jellyfish' },
      { img: 'assets/aquarium.jpeg', cap: '“From now on, we all are circling.”' },
      { h: 'The certificate', id: 'nara-cert' },
      { img: 'assets/cert.jpeg', cap: 'With Professor Fugo Takasu' },
      { note: 'Sorry, I was 70 kg at the time so I was a bit overframe, lmao.' }
    ]
  },
  {
    slug: 'what-a-generation', private: true, date: '2025-02-23', read: '1 min read', tags: ['life', 'diary'],
    title: 'What a generation',
    excerpt: 'But now I\'m always worried that I\'m making the wrong choice.',
    body: [
      { p: 'But now I\'m always worried that I\'m making the wrong choice. That I\'ll end up super poor and unsuccessful because I didn\'t keep going with that engineer degree that "guarantees a good job" or whatever. It sucks, I\'m always worrying about it, that I\'m not doing enough to do well, that any time I spend relaxing is time wasted because there\'s no guarantee things will be good after college.' },
      { p: 'What a generation.' }
    ]
  },
  {
    slug: 'all-by-luck', private: true, date: '2024-10-16', read: '1 min read', tags: ['life', 'diary'],
    title: 'All by luck',
    excerpt: 'I did realize this for a while. But dealing with it is not that easy. Sometime it fades away for a moment, then it came back.',
    body: [
      { p: 'I did realize this for a while. But dealing with it is not that easy. Sometime it fades away for a moment, then it came back. Feeling you aren\'t goood enough, you are here, is all by luck.' },
      { p: 'I don\'t understand why. I do know for 100 percent that I got all these thing by myself. I have tremendous amounts of sleepless night; I work from 3 o\'clock for a competition till late night and win it. Though I still feel like I won it by luck.' },
      { p: 'No amount of money can make me feel safe. I know why I felt like this: I just scared like someday this doesn\'t work anymore, and I will become useless. Sitting down, I\'ve dealing with so much thing lately that I didn\'t even have time to think, or even care about anything else. I\'m tired, but not that tired. I\'m tired enough to don\'t want to do anything.' },
      { p: 'It\'s not like I need someone talk to me and said "you\'re worthy, you are not a piece of trash, you may become successful oneday".' },
      { p: 'I\'m the only one who can solve the problem myself.' },
      { p: 'I hope I can surpass this feeling soon. Some moment I just wanna die.' },
      { p: '-JD-' }
    ]
  },
  {
    slug: 'tram-dau-phuong', archived: true, date: '2024-04-10', read: '1 min read', tags: ['poetry', 'tiếng việt'],
    title: 'Trâm Đầu Phượng',
    excerpt: 'Tay xinh gửi rượu hoàng đằng, / Đầy thành xuân sắc, bền tường liễu xanh.',
    body: [
      { p: 'Tay xinh gửi rượu hoàng đằng,<br>Đầy thành xuân sắc, bền tường liễu xanh.<br>Gió đông ác nghiệt đã đành,<br>Ai hay bạc cả ân tình vì đâu.<br>Lòng riêng đeo nặng mối sầu,<br>Bao năm xa cách đơn cô một mình.<br>Sai! Sai! Sai! Xót xa tình.<br>Người ơi, gầy võ dáng hình vì xuân<br>Lụa hồng thấm ngấn lệ hoen,<br>Hoa đào rơi rụng lầu xuân vắng người.<br>Minh sơn thệ hải bao lời,<br>Mà phong thư gấm gởi người được đâu.<br>Thôi đừng phiền lụy chi nhau.' },
      { p: '- Lục Du - Trâm Đầu Phượng' },
      { img: 'assets/garden-of-words.jpg', cap: '言の葉の庭 — The Garden of Words' }
    ]
  },
  {
    slug: 'happy-new-year', date: '2024-01-05', read: '1 min read', tags: ['music', 'life'],
    title: 'Happy New Year',
    excerpt: 'Seems to me now / That the dreams we had before / Are all dead, nothing more / Than confetti on the floor',
    body: [
      { p: 'Seems to me now<br>That the dreams we had before<br>Are all dead, nothing more<br>Than confetti on the floor<br>It\'s the end of a decade<br>In another ten years time<br>Who can say what we\'ll find<br>What lies waiting down the line<br>In the end of eighty-nine' },
      { p: '- ABBA - Happy New Year' },
      { img: 'assets/bus-stop-night.jpg', cap: '' }
    ]
  },
  {
    slug: 'how-should-we-live-our-lives', date: '2023-09-02', read: '4 min read', tags: ['life', 'quora'],
    title: 'How should we live our lives?',
    excerpt: 'I know a close family friend. Dedicated Doctor. Loving husband. Caring father.',
    body: [
      { note: 'An answer I liked on Quora. I have forgotten the author’s name; the words below are theirs, not mine.' },
      { p: 'How do I learn how to live life?' },
      { p: 'How should we live our lives?' },
      { p: 'I know a close family friend.' },
      { p: 'Dedicated Doctor. Loving husband. Caring father. Professionally, he was a very successful person. He ran his own hospital.' },
      { p: 'He was famous in the area for his many philanthropic deeds, timely help for the needy, and selfless dedication toward his work. Locals had a faith that visiting him would be the cure for most ailments. They trusted him. He was god-like.' },
      { p: 'He was also famous in my family circles for his strong atheistic views. Reasoning, logic, and objective approaches formed the very core of his life.' },
      { p: 'My family is deep-rooted in Christianity and thus his stance looked oddly outlandish.' },
      { p: 'He was very rich, at least compared to most people in my family. My mom and dad do not have a car even now. But this man had three cars ten years ago. He was a dog lover. He had five dogs.' },
      { p: 'Frequent international tours. Finest food. Stunning cars. Grand lifestyle. Put all these with this: kind, altruistic, balanced, and charismatic personality.' },
      { p: 'That was him. The perfect package.' },
      { p: 'Naturally, as a young man, I considered him my role model. I could not sense a false note anywhere.' },
      { p: 'The final year of my engineering.' },
      { p: 'He was diagnosed with Pancreatic cancer. The news struck us like lightning. The whole family scrabbled its way to his home.' },
      { p: 'His life came crashing like a meteor. The whole town was in disbelief and shock.' },
      { p: 'Many stupid but concerned questions were raised: “How could this happen to HIM?” “Why HIM, of all people?” “How could this happen to a Doctor?”' },
      { p: 'Regardless of the commotion, his time kept ticking. I remember visiting him during his last two months.' },
      { p: 'I literally stopped breathing for a moment when I entered his home.' },
      { p: 'The curtains had been enveloped with dust. The floor had not been mopped. The beautiful plants outside had started dying. The cars stood there begging for attention.' },
      { p: 'Three of the five dogs had been given away. “He wanted to keep Fido and Henry until…” the maid said with a trembling voice, holding on to my mom.' },
      { p: 'Every face in the home was grief-stricken. Death prevailed in the room. There was an absolute silence in the home. Deafening silence.' },
      { p: 'When I walked to his bed-side, every tinge of charm, glamour, and life his face once had had deserted him. He was pale and lifeless.' },
      { p: 'There were pastors in his home. He had apparently requested for people from all faiths to pray for him. There were bibles all over. Verses from the Quran and bible had been pasted all over the wall.' },
      { p: 'His wife told me about the changes he had been showing ever since the diagnosis. That night, I witnessed the horrors of his pain.' },
      { p: 'I was in the hall and I could hear him wailing in his room. “Someone save me. Take this pain away from me. Jesus, please hear me. I beg you. IS THERE A GOD WHO HEARS ME?”' },
      { p: 'I could clearly hear him sobbing like a 10-year old. I could hear thumps. Slaps. Something clawing the ground. Something being dragged on the floor. Something wriggling.' },
      { p: 'A few minutes later.' },
      { p: '“Darling, forgive me. PLEASE FORGIVE ME. PLEASE TELL ME I WILL LIVE.. JUST TELL ME…JUST….ahhhhhhh”' },
      { p: 'And then some unintelligible mumbling. Muffled screams. Muted and menacing.' },
      { p: 'This continued for almost an hour. And then, silence, marred intermittently by a woman sobbing. His wife.' },
      { p: 'The next morning, the wife said that such nights had become a norm. She said how badly she wished he died instead of enduring the pain.' },
      { p: 'I heard her crying into my mom’s chests: “Akka, I want him to die, but he keeps saying some miracle will happen and he will survive.”' },
      { p: 'I left his home, but my mom told me of how his final hours were.' },
      { p: '“He kept begging to ALL the gods before stumbling into unconsciousness.” “He sobbed, pleadingly.”' },
      { p: 'He kept believing in a miracle. He waited.' },
      { p: 'We hold on to so many ideologies. Beliefs. Plans. Rules. Policies. Everything is just a facade.' },
      { p: 'When your oxygen runs out. When the last drop of your blood trickles down. When the last month of your life nears. When the last moment arrives.' },
      { p: 'When your life is on the cliffhanger, the human inside you kicks his way out. Trembling. Begging. Pleading. Disproving all the massive facades you had built all your life.' },
      { p: 'Every brick of the wall you have built will be blown to smithereens. Your knowledge will vanish. Remember, the man who waited for a miracle was a doctor.' },
      { p: 'You and I are fragile. Just wet fluttering tissues.' },
      { p: 'Stop building facades. Be whoever you want to be. Atheist. Religious. Fat. Thin. Rich. Poor. Famous. Obscured.' },
      { p: 'It does not matter. Just Start living while you still can. Love more. Live more. Lose the hatred. Lose the arrogance.' },
      { p: '’Cause no matter how you choose to live, death beckons.' },
      { p: '-Quora-' }
    ]
  },
  {
    slug: 'live-free', archived: true, date: '2023-08-25', read: '2 min read', tags: ['life', 'diary', 'music'],
    title: 'Live free',
    excerpt: 'It\'s part of our life that we need to sacrifice something to achieve something, but that\'s the thing.',
    body: [
      { p: 'Well, I just want to write something today.' },
      { p: 'It\'s part of our life that we need to sacrifice something to achieve something (it could be better or worse), but that\'s the thing.' },
      { p: 'Truthfully, I want to get a lot of things, but I don\'t really know whether they are good or not. Thinking about it is one of several ways to know, but just thinking isn\'t enough.' },
      { p: 'Also, I always consider that the "youth" things almost every young man out there talks about, like "having fun", chilling out with your friends, playing games, going travelling, etc., are not really "living"? That\'s just an excuse to enjoy their life without any consequences, and if someone says they are wasting their life, they will say it\'s because they were young.' },
      { p: 'Well, I still hate that one, but I found something in it that might be right.' },
      { p: 'Doing something you like is not that bad, especially when you don\'t know what to do.' },
      { p: 'All this is about the war between dream and reality. I didn\'t know what to do or what to learn because I was scared it would be wrong; now it doesn\'t confuse me anymore.' },
      { p: 'I\'m just going to go ahead and do one thing, no matter whether it turns out worse or better than the other one.' },
      { p: 'For sure, that choice is not as bad as you think; it just might not be as good as the other.' },
      { p: 'That\'s all. Now I\'m going right back to my work and keep doing it. Have a good day, sir.' },
      { p: 'Oh, and one more thing: I\'ve got some lyrics here, from one of my favourite songs.' },
      { p: 'They gonna try to tell you no<br>Shatter all your dreams<br>But you gotta get up and go<br>To bigger better things' },
      { p: '- Mac Miller -' },
      { p: 'Live free, mate.' },
      { img: 'assets/live-free.jpg', cap: '' }
    ]
  },
  {
    slug: 'nhin-thau-trai-tim', archived: true, date: '2023-02-27', read: '1 min read', tags: ['books', 'murakami', 'tiếng việt'],
    title: 'Nhìn thấu trái tim',
    excerpt: 'Nhưng dù có hiểu nhau thế nào, dù có yêu say đắm thế nào đi nữa thì tôi e rằng, nhìn thấu trái tim người khác là điều không thể.',
    body: [
      { p: '“Nhưng dù có hiểu nhau thế nào, dù có yêu say đắm thế nào đi nữa thì tôi e rằng, nhìn thấu trái tim người khác là điều không thể. Đòi hỏi này chỉ khiến bản thân đau khổ mà thôi. Tuy nhiên, nếu là trái tim của mình thì chỉ cần nỗ lực thôi là có thể nhìn thấu được. Vì vậy, rốt cuộc điều chúng ta phải làm chẳng phải là thu xếp một cách ổn thỏa và thành thật với chính trái tim mình hay sao. Nếu thực sự mong muốn nhìn thấu người khác thì chỉ còn cách là nhìn thẳng, thật sâu vào chính con người mình.”' },
      { p: '- Haruki Murakami, Men Without Women -' }
    ]
  },
  {
    slug: 'memory-is-a-funny-thing', date: '2023-01-12', read: '1 min read', tags: ['books', 'murakami'],
    title: 'Memory is a funny thing',
    excerpt: 'Memory is a funny thing. When I was in the scene, I hardly paid it any mind.',
    body: [
      { p: '“Memory is a funny thing. When I was in the scene, I hardly paid it any mind. I never stopped to think of it as something that would make a lasting impression, certainly never imagined that eighteen years later I would recall it in such detail. I didn’t give a damn about the scenery that day. I was thinking about myself. I was thinking about the beautiful girl walking next to me. I was thinking about the two of us together, and then about myself again. It was the age, that time of life when every sight, every feeling, every thought came back, like a boomerang, to me. And worse, I was in love. Love with complications. The scenery was the last thing on my mind.”' },
      { p: '- Haruki Murakami, Norwegian Wood -' }
    ]
  },
  {
    slug: 'what-do-we-have-left', archived: true, date: '2022-10-20', read: '2 min read', tags: ['life', 'diary'],
    title: 'What do we have left',
    excerpt: 'It\'s not about money, it\'s not about love, or anything else; it\'s about people and how they treat their lives.',
    body: [
      { p: 'There are a lot of things that I want to say these days, but around them there is always one thing. It\'s not about money, it\'s not about love, or anything else; it\'s about people and how they treat their lives. I feel the disrespect for their lives coming from the bottom of their hearts. I just don\'t get it.' },
      { p: 'Why do they need to be like that? Why?' },
      { p: 'I could say shit like this all day, but you know, the reason behind this account is that every day my brain throws some shit at me, and I just don\'t want to keep it to myself, so I push it back out to the social, like this.' },
      { p: 'People nowadays are something that I didn\'t understand, still don\'t, and never, ever will.' },
      { p: 'I hate \'em. They say pride is gonna destroy someone, but without pride, who are they?' },
      { p: 'Well, in the book <i>Man\'s Search for Meaning</i>, there\'s a question that is always in my head: "What do we have after we lose everything, like money, a job, a degree, all that stuff?" It reminds me of what really matters in life. Well, anyone can have their own answer, but for me, it can be anything, you know.' },
      { p: 'For a dad, it\'s his son, his wife.' },
      { p: 'For a mom, it\'s her parents, her home.' },
      { p: 'And that\'s the key.' },
      { p: 'I wish people could just put money behind life and get a life, truly living, not just trying to exist.' },
      { p: 'Anyway, I still hate people, and it will never change, at least for some years.' }
    ]
  },
  {
    slug: 'khong-con-nhung-co-don', private: true, date: '2022-10-20', read: '2 min read', tags: ['life', 'diary', 'tiếng việt'],
    title: 'Chúc thế giới những 20 tháng 10 sau sẽ không còn những "cô đơn"',
    excerpt: 'Giá mà mỗi một người có một ngày nghỉ cho riêng mình.',
    body: [
      { p: 'Giá mà mỗi một người có một ngày nghỉ cho riêng mình.' },
      { p: 'Việc tất cả có chung một dịp đặc biệt, nên cứ vào những dịp ấy, mọi người cứ phải chen chúc nhau, chờ đợi để được tận hưởng cái hạnh phúc lẽ ra phải có, chứ không như được ban ơn như vậy.' },
      { p: 'Một mặt khác, việc tất cả mọi người cùng có chung những dịp nghỉ ngơi như này, đấy là việc người cô đơn, người không hạnh phúc, người đang hạnh phúc cùng nhau có một dịp nghỉ ngơi. Lúc này:' },
      { p: '"Người cô đơn sẽ càng cô đơn, người không hạnh phúc sẽ càng không hạnh phúc, và người hạnh phúc, tôi tin, cũng không muốn nhìn thấy cảnh này."' },
      { p: 'Đương nhiên, xã hội không vận hành theo cách tôi muốn được.' },
      { p: 'Một lần nữa, tôi ghét mạng xã hội. Mọi người, ai cũng sẽ có lúc buồn khi dùng mạng xã hội.' },
      { p: 'Bạn biết đấy, chúng ta luôn luôn chỉ đăng tải những khung cảnh hạnh phúc lên mạng xã hội. Điều đó vô hình chung tạo ra ảo tưởng cho những người xung quanh, rằng cái người đấy, người kia sao lại hạnh phúc đến vậy, rằng tại sao cuộc sống mình lại tồi tệ đến thế.' },
      { p: 'Họ quên mất việc ai trong chúng ta cũng có những vấn đề riêng, và không ai tránh được cả.' },
      { p: 'Thôi, dừng tại đây vậy...' },
      { p: 'Chúc thế giới những 20 tháng 10 sau sẽ không còn những "cô đơn".' }
    ]
  }
].filter((p) => !p.archived); // archived: true hides a post everywhere; remove the flag to bring it back

const PUBS = [
  {
    kind: 'Oral', date: '2026-08-30',
    authors: 'D. T. Tuan, N. T. Hieu, A. I. Vodchits, V. A. Orlovich, P. H. Minh, V. Duong (2026)',
    title: 'Raman spectroscopic identification of chemicals using a closed-form Bayesian marginal likelihood',
    venue: 'FEE 2026 – National Conference on High-Tech Applications in Practice, Military Institute of Science and Technology, Hanoi (9 Oct 2026). <a href="uploads/papers/fee-2026-bayesian-raman.pdf" target="_blank" rel="noopener" style="color:var(--color-accent)">Paper PDF</a> · <a href="uploads/papers/fee-2026-slides.pdf" target="_blank" rel="noopener" style="color:var(--color-accent)">Slides PDF</a>'
  },
  {
    kind: 'Poster', date: '2026-08-30',
    authors: 'D. T. Tuan, N. T. Hieu, P. H. Minh, V. Duong (2026)',
    title: 'Raman peak matching for component detection in compounds',
    venue: '14th International Conference on Photonics and Applications (ICPA-NCOS 14). <a href="uploads/papers/icpa-ncos-14-peak-matching.pdf" target="_blank" rel="noopener" style="color:var(--color-accent)">Paper PDF</a> · <a href="uploads/papers/icpa-ncos-14-poster.pdf" target="_blank" rel="noopener" style="color:var(--color-accent)">Poster PDF</a>'
  },
  {
    kind: 'Proceedings', date: '2025-12-01',
    authors: 'Dinh, T. T. & Duong, V. (2025)',
    title: 'Raman spectroscopy for methanol detection: 1D vs. 2D CNN performance evaluation',
    venue: 'Proceedings of the 9th International Conference on Applied and Engineering Physics (ICAEP-9), Nha Trang, Vietnam. ISBN 978-604-357-474-6. <a href="https://drive.google.com/file/d/14afwEQsOZ3XkHiRBsLrkNgR8n0127yDh/view?usp=sharing" target="_blank" rel="noopener" style="color:var(--color-accent)">Proceedings PDF</a>'
  }
];

const PROJECTS = [
  {
    kind: 'Web app', date: '2026-09',
    title: 'RamanSisyphean — Raman spectral identification in the browser',
    summary: 'Drop a Raman spectrum (.txt / .csv) and get a ranked list of candidate substances with posterior probabilities. Bayesian evidence against a Legendre-polynomial null model, within-class PCA and a top-20 re-rank over a library of 11 601 spectra from 804 substances (RRUFF minerals and a 785 nm pharmaceutical set). Strict leave-one-out top-1 is 84.3%; on copies degraded by noise, fluorescence and axis drift it identifies 95.3% against 83.5% for cosine HQI, and 71.1% carries over to spectra recorded on other instruments. Fluorescence and absorption spectra can be fused in, and five known spectra calibrate the unknown-substance threshold for a new instrument. The whole pipeline — interpolation, Savitzky–Golay, ALS baseline, L2 normalisation, matching — is ported 1:1 from the Python research code and runs entirely client-side: no server, no upload.',
    tags: ['Raman', 'Bayesian inference', 'PCA', 'JavaScript'],
    live: 'https://sisypheanhus.github.io/raman/',
    source: 'https://github.com/SisypheanHUS/raman'
  }
];

const ACTIVITIES = [
  { when: '2024', what: 'Samsung Innovation Campus, Artificial Intelligence Course' },
  { when: '30 Jul — 8 Aug 2025', what: 'Summer School on Mathematical Biology, VIASM' },
  { when: 'Aug 2025', what: 'Summer research program, Group of Mathematical Biology, Nara Women’s University' },
  { when: '10 — 14 Aug 2026', what: 'Summer School on Mathematical Physics 2026, HCMUS' }
];

const MATERIALS = [
  {
    name: 'Optimization, Approximation and Basic Analysis',
    items: [
      { ref: 'D. Luenberger', title: 'Optimization by Vector Space Methods', formats: 'hardcopy, kindle [much cheaper]', note: 'This was an outgrowth of Luenberger’s PhD thesis. It is a very friendly introduction to basic concepts of functional analysis, and a treatment of optimization in abstract spaces. A masterful example of great exposition, and extremely useful.' },
      { ref: 'S. Boyd and L. Vandenberghe', title: 'Convex Optimization', formats: 'hardcopy/kindle, free copy', note: 'Friendly, free, complete. It focuses on the theory of optimization, in a discursive but rigorous way. Can be read back to back for self-instruction. Very good reference.' },
      { ref: 'B. Bollobas', title: 'Linear Analysis, 2nd ed.', formats: 'hardcopy', note: 'Undergraduate course material on functional analysis covering all the bases for the working analyst. The easiest treatment I know of, written by another master expositor.' },
      { ref: 'E. W. Cheney, W. Light', title: 'A Course In Approximation Theory', formats: 'Hardcopy', note: 'You need to know approximation theory, especially in the era of overcomplete models. This is a book about the theory of AT. It will open your mind to new concepts.' }
    ]
  },
  {
    name: 'Linear Algebra',
    items: [
      { ref: 'L. N. Trefethen, Bau', title: 'Numerical Linear Algebra', formats: 'paperback', note: 'The best way to learn linear algebra is to learn numerical linear algebra. Great introduction to matrix decompositions and computation of projections.' },
      { ref: 'G. Golub, C. Van Loan', title: 'Matrix Computations, 4th ed.', formats: 'hard/paper/soft', note: 'The bible of numerical linear algebra. So clear and useful. Mostly useful as a reference' },
      { ref: 'P. R. Halmos', title: 'Finite Dimensional Vector Spaces', formats: 'hardcopy', note: 'How to get intuition about linear algebra. Undergraduate-level but not dumb' },
      { ref: 'R. Bhatia', title: 'Matrix Analysis', formats: 'hard/paper', note: 'This is in equal parts linear algebra and functional analysis in finite spaces. It is advanced and synthetic. If you know the contents of this book, you know linear algebra.' }
    ]
  },
  {
    name: 'Probability',
    items: [
      { ref: 'R. Durrett', title: 'Probability, 5th ed.', formats: 'hard/softcover', note: 'I learned graduate probability on this book. Not easy. It has thoroughly corrected typos. Self-contained. Interesting examples.' },
      { ref: 'D. Williams', title: 'Probability with Martingales', formats: 'softcover/ebook', note: 'Breezy reading, the shortest book to quickly learn measure-theoretic probability. It’s funny, it’s enlightening. It changed my life because it made me fall in love with probability.' },
      { ref: 'R. Vershynin', title: 'High-Dimensional Probability', formats: 'hardcover/ebook, free softcopy', note: 'Covers concepts that are relevant to machine learning, PAC bounds, concentration results, geometry of convex bodies/norms in high dimensions. Very well-written and friendly.' },
      { ref: 'J. Nair, A. Wierman, B. Zwart', title: 'The Fundamentals of Heavy', formats: 'hardcover/kindle', note: 'This is the best short introduction to heavy-tailed phenomena. Relevant to finance people.' },
      { ref: 'T. Cover, J. Thomas', title: 'Elements of Information Theory, 2nd ed.', formats: 'hardcover/paperback/kindle', note: 'A classic of exposition. Not really probability, I know. I use it mostly as a reference.' }
    ]
  },
  {
    name: 'Machine Learning / Statistics',
    items: [
      { ref: 'K. P. Murphy', title: 'Probabilistic Machine Learning: an Introduction · Advanced Topics', formats: 'Kindle/hardcover', note: 'These two books are some of the best theoretical (but with an eye to applications) intro to ML.' },
      { ref: 'M. Mohri, A. Rostamizadeh, A. Talwalkar', title: 'Foundations of Machine Learning, 2nd ed.', formats: 'Kindle/hardcover', note: 'I love this book because it is short, selective, elegant. It makes you understand the concepts behind ML.' },
      { ref: 'T. Hastie, R. Tibshirani, J. Friedman', title: 'The Elements of Statistical Learning, 2nd ed', formats: 'hard/softcover/kindle, free copy', note: 'Dated, with a poor treatment of neural networks, and questionable ideas about model selection. But unsupervised learning, PCA, ensemble methods are still masterfully explained.' },
      { ref: 'L. Wasserman', title: 'All of Statistics · All Nonparametric Statistics', formats: 'hardcopy/kindle', note: '' },
      { ref: 'F. E. Harrell Jr.', title: 'Regression Modeling Strategies', formats: 'hard/softcover/etextbook', note: '' }
    ]
  },
  {
    name: 'Finance',
    items: [
      { ref: 'J. Cochrane', title: 'Asset Pricing', formats: 'hardcover/kindle', note: 'It has a very unique style: Cochrane uses "I" and "you" a lot. He focuses on concepts, and explains factor models, empirical pricing and Generalized Method of Methods like no one else.' },
      { ref: 'L. Harris', title: 'Trading and Exchanges', formats: 'hardcover/paperback/kindle', note: 'Overlong but essential treatment of the institutional details of market structure. A bit dated.' },
      { ref: 'J.P. Bouchaud, M. Potters', title: 'Theory of Financial Risk and Derivative Pricing', formats: 'hard/soft/kindle', note: 'Another old book, written when Bouchaud was relatively new to the game. It’s full of ideas and has aged well' },
      { ref: 'M. Isichenko', title: 'Quantitative Portfolio Management', formats: 'hard/kindle', note: 'This is the best available book on quantitative investing written by an actual practitioner. It’s scattershot and in parts generic, but still worth reading.' },
      { ref: 'J. Danielsson', title: 'The Illusion of Control', formats: 'various formats', note: 'The best (most intelligent, well written) book on broad, macro-level risk management available. Very accessible, just a bit too long.' },
      { ref: 'G. Connor, L. R. Goldberg, R. A. Korajczyk', title: 'Portfolio Risk Analysis', formats: 'hardcover/etextbook', note: 'Connor worked as a consultant to Barra, and Goldberg worked at Barra for many years. This book is clear and a good introduction to factor models' }
    ]
  },
  {
    name: 'My own picks',
    items: [
      { ref: 'G. A. Paleologo', title: 'Advanced Portfolio Management: A Quant’s Guide for Fundamental Investors', formats: 'hardcover/kindle', note: 'Gappy’s first book. Factor models, risk and position sizing, written for fundamental investors who pick stocks rather than build models.' },
      { ref: 'G. A. Paleologo', title: 'The Elements of Quantitative Investing', formats: 'hardcover/kindle', note: 'Gappy’s second book, the systematic side: factor models, portfolio construction and backtesting for quantitative investors.' },
      { ref: 'G. Coqueret, T. Guida', title: 'Machine Learning for Factor Investing', formats: 'hardcover/kindle, free online version', note: 'Machine learning applied to factor investing end to end: data, features, trees, neural networks and backtests, with code in R (and a Python edition).' }
    ]
  }
];

const RESUME = {
  school: 'Vietnam National University — University of Science',
  degree: 'Bachelor of Science in Applied Mathematics · GPA 2.89/4',
  years: 'Aug 2022 — Sep 2026 · Hanoi, Vietnam',
  courses: 'Main courses: differential equations, calculus, PDEs, probability theory, mathematical modelling, statistics. Thesis: Raman Spectroscopy for Methanol Detection, advised by Dr. Vu Duong (Institute of Physics, VAST).',
  roles: [
    {
      role: 'Backend Developer', org: 'Atlassian Partner',
      place: 'Hanoi, Vietnam', when: 'Nov — Dec 2026',
      bullets: [
        'Supporting enterprise e-commerce operations on SAP Commerce Cloud (Hybris), including order flows, catalogue, pricing, promotions, inventory, payment, and delivery.',
        'Investigating technical issues through log analysis, configuration checks, SQL queries, and defect reproduction, managing technical tickets and escalations in Jira according to SLA requirements.',
        'Supporting incident handling, Business Validation Testing (BVT), release validation, and technical documentation in collaboration with QA, DevOps, and client-side technical teams.'
      ]
    },
    {
      role: 'Specialist', org: 'VinSmart Future',
      place: 'Hanoi, Vietnam', when: 'Jul 2026',
      bullets: [
        'Fintech team: anomaly detection with ML models.',
        'Studied and evaluated machine learning approaches for fraud detection, including XGBoost and Random Forest, using the PaySim dataset.'
      ]
    },
    {
      role: 'Intern', org: 'VinSmart Future',
      place: 'Hanoi, Vietnam', when: 'Apr — Jun 2026',
      bullets: [
        'LLM and AI infrastructure.'
      ]
    },
    {
      role: 'Intern AI Engineer', org: 'Kaopiz',
      place: 'Hanoi, Vietnam', when: 'Feb — Mar 2026',
      bullets: [
        'Researched and evaluated tools for AI-driven workflow automation.',
        'Explored OpenClaw to automate routine tasks, including Jira work logging, data crawling, and multi-source aggregation.',
        'Assessed Mem0 for chatbot memory, covering its strengths, limitations, and use cases, and compared it with alternative memory approaches: vector databases, retrieval-augmented generation (RAG), and long-term memory layers.'
      ]
    },
    {
      role: 'Wanderer of Thoughts', org: 'Under a good tree',
      place: 'On-site', when: 'Dec 2025 — Mar 2026',
      bullets: [
        'Full-time self-directed study in pure and applied mathematics, building a deeper foundation for quantitative and scientific research.'
      ]
    },
    {
      role: 'Summer Research Student', org: 'Vietnam Institute for Advanced Study in Mathematics',
      place: 'Hanoi, Vietnam', when: 'Aug — Nov 2025',
      quip: 'great experience. Never coming back, I promise.',
      bullets: [
        'VIASM Summer School, Research Experience for Undergraduates 2025.',
        'Research in epidemic modeling and actuarial science under the supervision of Dr. Hoang Manh Tuan.',
        'Contributor of a manuscript on a modified SIS model for health insurance pricing.'
      ]
    },
    {
      role: 'Summer Program on Mathematical Modeling', org: 'Nara Women’s University',
      place: 'Nara, Japan', when: 'Aug 2025',
      bullets: [
        'Organized by Prof. Takasu Fugo (Nara Women’s University) with co-organizers Fajar Adi Kusumo and Nanang Susyanto (UGM, Indonesia).',
        'Intensive English-language program on mathematical modeling of population dynamics: ODEs, stochastic models, and Python-based simulations.',
        'Developed and presented a SIR modeling project in R.'
      ]
    },
    {
      role: 'Summer School Participant', org: 'VNUHCM University of Science · VIASM',
      place: 'Ho Chi Minh City, Vietnam', when: 'Aug 2026',
      bullets: [
        'Summer School on Mathematical Physics 2026, lectures on conservation laws, shock curves, and Schrödinger operators.'
      ]
    },
    {
      role: 'Research Assistant', org: 'Institute of Physics, Vietnam Academy of Science and Technology',
      place: 'Hanoi, Vietnam', when: 'Jul 2025 — Present',
      quip: 'If you’re reading this, professor. thank you for guiding a confused particle.',
      bullets: [
        'Research under the supervision of Dr. Vu Duong, applying mathematical modeling and machine learning to Raman spectroscopy.',
        'Bayesian spectral library search for chemical identification, calibration and uncertainty quantification, and benchmarking against classical and deep-learning baselines (1D/2D CNN) on public and cross-instrument datasets.',
        'Proposed a deep learning-based approach for quantifying methanol concentration in ethanol–methanol mixtures using Raman spectroscopy.',
        'First author of three conference papers: one at ICAEP-9 (2025) and an oral paper at FEE 2026 and a poster at ICPA-NCOS 14 (2026).'
      ]
    },
    {
      role: 'Research Consultant', org: 'WorldQuant BRAIN',
      place: 'Hanoi · Remote', when: 'Apr 2024 — Present',
      quip: 'Trying to predict the unpredictable while pretending it’s science.',
      bullets: [
        'Develop and validate quantitative alpha signals using Python for data analysis and systematic backtesting, covering hypothesis generation, signal construction, and out-of-sample robustness.',
        'Submitted 1,800+ alphas across global equity markets using Fast Expression Language and Python; built automated pipelines for template mining, correlation-based selection, and Power Pool allocation.',
        '4-time Grandmaster (top 2%) and 2-time Master (top 8%) in the Genius Program, out of 10,000+ consultants.',
        'Exclusive delegate from Vietnam — among 12 selected globally — for the IQC 2025 finals in Singapore.'
      ]
    }
  ],
  skills: [
    { group: 'Programming languages', items: ['Python', 'Java', 'R', 'SQL', 'Fast Expression Language', 'LaTeX'] },
    { group: 'Frameworks & tools', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'NumPy', 'Pandas', 'SAP Commerce Cloud (Hybris)', 'Git', 'Docker', 'Jira'] },
    { group: 'Knowledge areas', items: [
      'Machine learning', 'Deep learning', 'Optimization', 'Factor investing', 'Portfolio management',
      'Backtesting', 'Quantitative research', 'Mathematical modeling', 'E-commerce systems'
    ] },
    { group: 'Languages', items: [
      'Vietnamese — Native',
      'English — TOEIC 890 (L/R 460/430)',
      'Japanese — JLPT N5'
    ] }
  ],
  awards: [
    '1st prize, International Quant Championship 2024 — University Round (37,000+ participants)',
    '9th place, International Quant Championship 2024 — National / Regional Round'
  ]
};

const ABOUT = {
  paras: [
    'I am Tuấn, an applied mathematics graduate in Hà Nội, now working as a research assistant, a research consultant, and currently working on myself. I will pursue a master\'s degree in mathematics in Germany in the near future.',
    'This site exists because I kept losing my own notes. Everything here is something I wrote for myself first: derivations I needed to get straight, guides I wrote after a forum thread got the same question five times, and a few posts that are honestly just diary entries with equations in them.',
    'If any of it is useful, take it. If any of it is wrong, tell me — that is the more valuable email of the two.'
  ]
};

/* Film stills. A page or post opens on `img`; `at` says which part of the photograph to keep when it is
   cropped wide ('50% 80%' keeps the lower part). A post not listed here uses the first photograph in its
   body; null makes it a text card. */
const STILLS = {
  home: { img: 'assets/ps-00.jpeg', at: '50% 60%' },
  publications: { img: 'assets/lecture-ugm.jpeg', at: '50% 60%' },
  materials: { img: 'assets/ps-03.jpeg', at: '50% 45%' },
  resume: { img: 'assets/hue-2026/truong-tien.jpg', at: '50% 50%' },
  about: { img: 'assets/mirror-nara.jpeg', at: '50% 45%' },
  posts: {
    'om-lay-nhung-gi-con-ven-nguyen': { img: 'assets/ha-noi-2026/ga-ha-noi.jpg', at: '50% 45%' },
    'dung-lai-o-hue': { img: 'assets/hue-2026/ven-song.jpg', at: '50% 60%' },
    'tu-hang-ghe-cuoi-cung': null,
    'hcm-physics-summer-school-2026': { img: 'assets/hcm-summer-2026/canteen-cat.jpg', at: '50% 75%' },
    'van-toc-roi-cua-la-hoa-anh-dao': { img: 'assets/byosoku5-sunset.jpeg', at: '50% 40%' },
    'mi-tom-hao-hao': { img: 'assets/ps-02.jpeg', at: '50% 50%' },
    icarus: null,
    'singapore-iqc-2025': { img: 'assets/iqc-2025/window-skyline.jpg', at: '50% 50%' },
    nara: { img: 'assets/ps-01.jpeg', at: '50% 50%' },
    'happy-new-year': { img: 'assets/bus-stop-night.jpg', at: '50% 45%' }
  }
};
