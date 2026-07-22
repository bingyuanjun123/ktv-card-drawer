const questions = [
    "被临时抓去当《中国好声音》导师，转身前学员问你想听他唱哪首非情歌，你脱口而出",
    "你在KTV里，朋友非让你唱一首歌来证明你\"很有文化\"，且这首歌里必须包含一个成语。",
    "你是个外卖骑手，暴雨天单子超时，你打开一首歌",
    "穿越到武侠片里当客栈老板娘，打算在客栈里高歌一曲",
    "深夜打车发现司机是你初恋，为了打破尴尬，你主动说放一首歌吧",
    "去参加综艺面试，导演让你唱一首炸场子的歌",
    "突然被拉进广场舞队伍，领舞让你选一首歌",
    "暗恋的人问有没有一首歌能代表你现在的心情",
    "早上起床发现闹钟变成了一首歌，你决定直接跟着唱完再去上班",
    "你被锁在超市里过夜，广播突然能用了，你放了一首",
    "走在路上被街头采访拦住，让你即兴唱一首带地名的歌",
    "你半夜失眠躺在床上，决定对着天花板唱一首",
    "刚被老板/老师劈头盖脸骂了一顿，走出办公室门，你戴上耳机选了一首",
    "在异乡的出租屋里煮了一碗面，看着窗外的万家灯火，你放了首",
    "鼓起勇气向暗恋的人表白被婉拒，走出咖啡厅下雨了，你对着雨唱了一首",
    "在抽屉里翻出一封二十年前自己写给未来的信，读完之后打开手机放了一首",
    "你是个修仙废柴，卡在筑基期三十年，这天你终于渡劫成功，天雷劈碎了你的茅屋，你站在废墟里仰天长啸",
    "穿越成冷宫里的弃妃，皇上突然驾到让你献曲一首",
    "你是古代送亲队伍里的陪嫁丫鬟，公主在花轿里哭了一路，你唱了一首歌哄她",
    "重生回到高中课堂，桌上是一写了一半的数学卷子，此情此景你高歌一曲",
    "穿越成了豪门弃妇，离婚协议签完那一刻，你踩着高跟鞋走出律所，按响了车里的播放键",
    "你是霸总文里被送出国的的小白花，飞机起飞前你关掉飞行模式，发了一条语音给霸总",
    "你是电竞文里的替补选手，决赛最后一场主力突然手伤，你临危受命上场",
    "你是校园文里被霸凌的转学生，放学后被堵在巷子里，你靠着墙从书包里掏出MP3",
    "你是魔教圣女，被正派围攻时众人让你投降，你站在断崖边上笑着喊了一声，来听我唱首歌",
    "一对互相看不顺眼但又不得不合作的冤家，任务结束本该分道扬镳，却在机场回头看见对方也在看你",
    "双向暗恋谁也不说，全靠闺蜜/兄弟在中间拱火，聚会时大家起哄让他们合唱一首",
    "白刃相接的那一刻，眼神认出了彼此",
    "重生回来的那个人看着眼前还没爱上自己的爱人",
    "娱乐圈文里CP营业期结束，两人最后一次合体直播，下播后镜头没关，他们以为关了，哼起了一首歌",
    "两人是破镜重圆的设定，但重圆后谁都不提当年分开的原因，某天突然听到一首老歌",
    "两人是合作了很多年的搭档，其中一人要跳槽了，最后一次一起加班到深夜，收拾东西时电脑随机播到了",
    "两人是命中注定的死敌，最后一次交手时双双重伤，倒在血泊里隔着三米对视",
    "歌名里含有一种花的名字",
    "脑海中最近一次想到的电视剧主题曲",
    "中二病发作时你将唱一首",
    "和春/夏/秋/冬季相关的一首歌",
    "歌名/歌词中含有人名",
    "江湖病发作准备唱一首",
    "认为对方一定没有听过的一首歌",
    "江南味很重的歌（不能选《江南》）",
    "你听过最纯爱的一首",
    "歌名里带有一个方向（东/南/西/北/上/下/左/右）",
    "前奏一响就能让你瞬间支棱起来",
    "最近学会的一首英文歌",
    "歌名/歌词里包含一种乐器名",
    "歌词里有一个\"吻\"字或描写亲吻场景的歌",
    "歌词开头第一句就是整首歌最高潮的歌",
    "让你想起学生时代某个特定课间十分钟的歌",
    "世界末日只能听最后一首，你会选",
    "翻唱版本比原唱还要让你上头的歌",
    "歌名包含一种颜色",
    "雨天窝在被窝里单曲循环",
    "歌词里提到过一种交通工具",
    "适合开车载朋友兜风时，摇下车窗放的歌",
    "影视曲，但比剧还要出圈",
    "歌名里有数字",
    "你曾把这首歌的某句歌词截下来当QQ签名/个签",
    "跨年/新年时，你用哪首歌告别过去",
    "作为城市电台午夜档主持人，接下来你要放哪首歌",
    "歌词中有一句曾是网络流行梗",
    "大于等于八个字的歌",
    "含有食物的歌（不包含零食饮料）",
    "打到一辆超臭的比亚迪秦，比亚迪秦的司机在播放",
    "你是一个混社会的黄毛，有天你约好要去打架，在打架的路上你会放",
    "在你自己的葬礼上，所有人都在哭泣，你意外获得能够操控音响现场播放一首歌儿的能力，你决定立刻大声放一首",
    "上学/上班路上，天降3条聚光灯！谁说人生没有观众，生活处处都是舞台，你决定立刻成为主角高歌一曲——",
    "你与相恋多年的爱人分手 好几年都没见过 你也开始自己的新生活听从家人和别人结婚 突然有天你在路上偶遇到他 你的脑海里瞬间蹦出一首歌",
    "小众歌曲（只有自己会唱）",
    "大众歌曲（大家都听过 歌红人不红）",
    "你会出马仙 再出之前你得放首歌才能让自己有这个能力 你放什么歌",
    "突然来到春晚演播厅，这不是演习，这是现场直播！新年的钟声即将敲响，不能辜负全国人民和全球华人，你决定唱一首——",
    "说你上岁数了你不爱听，红着脸辩驳你还很年轻，别人问说你最喜欢的影视剧主题曲，你却挠了挠头掏出一首暴露年龄的曼妙老东西——",
    "内容和睡觉强相关",
    "抖音热曲（必须过亿播放）",
    "你来到 ktv 想和 crush 表白 你选择",
    "中英文都有的歌名",
    "古风歌曲 不能有戏腔",
    "你在KTV里，朋友非让你唱一首歌来证明你\"很有文化\"，且这首歌里必须包含一个成语。",
    "小女子不才❤️，未得公子青睐🥀，扰公子良久，公子勿怪，公子向北走，小女子向南瞧👀，此生就此别过了😭，难以忘怀❤️，愿你三冬暖☕，愿你春不寒🫂，愿你天黑有灯💡，下雨有伞☔️只愿为公子吟唱一曲———",
    "不纠缠到底算什么爱情！不阴暗爬行算什么爱情！不要死要活算什么爱情！不死鸭子嘴硬算什么爱情！恨为爱之极，千言万语汇成一首歌———",
    "熊不熊有点文化？唱ktv不唱四大名著，就像唐诗不读李杜，吃泡面不加调料包；就像西方没有耶路撒冷，就像英国没有莎士比亚，就像印度没有泰戈尔，就像俄罗斯没有列夫托尔斯泰，就像古希腊没有帕特农神庙。他整个人的层次就卡在这里了，说明这人审美能力和自我修养不足，欣赏不了这种阳春白雪的高雅艺术，只能看到肤浅的外在的人设堆砌，参不透其中深奥的精神内核，只能度过一个相对失败的人生———",
    "你在KTV跟朋友哭诉生活不易，突然冲进来一对富豪夫妇，抱着你痛哭流涕，说你是他们失散多年的亲生女儿，你此时想用哪首歌表达你的心情"
];

let drawnIndices = [];
let isDrawing = false;

const drawBtn = document.getElementById('drawBtn');
const refreshBtn = document.getElementById('refreshBtn');
const closeBtn = document.getElementById('closeBtn');
const overlay = document.getElementById('overlay');
const card = document.getElementById('card');
const cardNumber = document.getElementById('cardNumber');
const cardQuestion = document.getElementById('cardQuestion');
const drawingOverlay = document.getElementById('drawingOverlay');
const drawnCountEl = document.getElementById('drawnCount');
const cardSlot = document.getElementById('cardSlot');

function getAvailableCount() {
    return questions.length - drawnIndices.length;
}

function updateStats() {
    drawnCountEl.textContent = drawnIndices.length;
}

function drawRandomQuestion() {
    const available = [];
    for (let i = 0; i < questions.length; i++) {
        if (!drawnIndices.includes(i)) {
            available.push(i);
        }
    }
    
    if (available.length === 0) {
        return null;
    }
    
    const randomIndex = available[Math.floor(Math.random() * available.length)];
    drawnIndices.push(randomIndex);
    return {
        index: randomIndex,
        question: questions[randomIndex]
    };
}

function showDrawingAnimation() {
    drawingOverlay.classList.add('active');
}

function hideDrawingAnimation() {
    drawingOverlay.classList.remove('active');
}

function showCard(result) {
    cardNumber.textContent = `No.${String(result.index + 1).padStart(2, '0')}`;
    cardQuestion.textContent = result.question;
    
    card.classList.remove('flipped');
    overlay.classList.add('active');
    
    requestAnimationFrame(() => {
        setTimeout(() => {
            card.classList.add('flipped');
        }, 300);
    });
    
    updateStats();
}

function hideCard() {
    overlay.classList.remove('active');
    card.classList.remove('flipped');
}

function drawCard() {
    if (isDrawing) return;
    
    if (getAvailableCount() === 0) {
        alert('本轮所有题目已抽完！点击\"刷新本轮\"可以重新开始哦~');
        return;
    }
    
    isDrawing = true;
    drawBtn.disabled = true;
    
    showDrawingAnimation();
    
    setTimeout(() => {
        hideDrawingAnimation();
        const result = drawRandomQuestion();
        if (result) {
            showCard(result);
        }
        isDrawing = false;
        drawBtn.disabled = false;
    }, 1500);
}

function refreshRound() {
    if (drawnIndices.length === 0) {
        alert('还没有抽过题目哦~');
        return;
    }
    
    if (confirm('确定要刷新本轮抽取吗？所有已抽取的记录将被清空。')) {
        drawnIndices = [];
        updateStats();
        hideCard();
    }
}

drawBtn.addEventListener('click', drawCard);
refreshBtn.addEventListener('click', refreshRound);
closeBtn.addEventListener('click', hideCard);

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        hideCard();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
        hideCard();
    }
    if (e.key === ' ' && !overlay.classList.contains('active') && !drawingOverlay.classList.contains('active')) {
        e.preventDefault();
        drawCard();
    }
});

updateStats();
