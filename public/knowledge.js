// 证据库：营养素的一般生理作用，不意味着吃一道菜就能预防或治疗疾病。
const SOURCES={
 guideline:{title:'中国居民膳食指南（2022）核心推荐 · 福建省卫健委',url:'https://wjw.fj.gov.cn/ztzl/jkjy/jkzgxd/202206/t20220615_5930367.htm',kind:'膳食结构'},
 cuisine:{title:'八大菜系 · 中国关键词',url:'https://www.china.org.cn/m/english/china_key_words/2024-08/29/content_117393720.html',kind:'菜系背景，非配方来源'},
 plate:{title:'Harvard Healthy Eating Plate',url:'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/',kind:'食物结构'},
 iron:{title:'NIH ODS · 铁',url:'https://ods.od.nih.gov/factsheets/iron-Consumer/',kind:'营养素作用'},
 calcium:{title:'NIH ODS · 钙',url:'https://ods.od.nih.gov/factsheets/Calcium-Consumer/',kind:'营养素作用'},
 vitaminC:{title:'NIH ODS · 维生素 C',url:'https://ods.od.nih.gov/factsheets/VitaminC-consumer/',kind:'营养素作用'},
 vitaminA:{title:'NIH ODS · 维生素 A',url:'https://ods.od.nih.gov/factsheets/VitaminA-Consumer/',kind:'营养素作用'},
 omega3:{title:'NIH ODS · Omega-3 脂肪酸',url:'https://ods.od.nih.gov/factsheets/Omega3FattyAcids-Consumer/',kind:'营养素作用'},
 thiamin:{title:'NIH ODS · 维生素 B1',url:'https://ods.od.nih.gov/factsheets/Thiamin-Consumer/',kind:'营养素作用'},
 choline:{title:'NIH ODS · 胆碱',url:'https://ods.od.nih.gov/factsheets/Choline-Consumer/',kind:'营养素作用'},
 iodine:{title:'NIH ODS · 碘',url:'https://ods.od.nih.gov/factsheets/Iodine-Consumer/',kind:'营养素作用'}
};
const NUTRIENT_FACTS={
 energy:{name:'碳水化合物',benefit:'提供日常活动所需的能量。',boundary:'主食有角色，不需要用单一食物的营养排名决定吃不吃。',source:'guideline'},
 protein:{name:'蛋白质',benefit:'为身体组织的维持与更新提供原料。',boundary:'结合主食与蔬果安排份量，兼顾全天总量。',source:'plate'},
 fiber:{name:'膳食纤维',benefit:'是日常肠道健康与食物多样性的一部分。',boundary:'逐渐增加全谷物和蔬菜，同时留意饮水与自己的肠胃感受。',source:'plate'},
 iron:{name:'铁',benefit:'参与血红蛋白的形成，帮助氧气运输。',boundary:'食物来源不同，铁的吸收也有差异；膳食搭配仍需多样。',source:'iron'},
 calcium:{name:'钙',benefit:'支持骨骼、牙齿与正常肌肉功能。',boundary:'豆腐的钙含量受凝固剂与品牌影响，查看标签能更了解实际来源。',source:'calcium'},
 vitaminC:{name:'维生素 C',benefit:'参与胶原蛋白形成，并帮助吸收植物性食物中的铁。',boundary:'加热和储存会影响含量，不给成菜承诺精确毫克数。',source:'vitaminC'},
 vitaminA:{name:'β-胡萝卜素',benefit:'身体可将部分转化为维生素 A，参与正常视觉与免疫功能。',boundary:'橙黄色蔬菜是这类营养的日常来源，作用要放在长期饮食中理解。',source:'vitaminA'},
 omega3:{name:'EPA / DHA',benefit:'属于 Omega-3 脂肪酸，是细胞膜的组成部分。',boundary:'鱼种和养殖方式影响含量，不把所有鱼都说成高 Omega-3。',source:'omega3'},
 thiamin:{name:'维生素 B1',benefit:'参与把食物中的营养转化为身体可用的能量。',boundary:'它参与正常能量代谢，食物份量仍需结合整餐安排。',source:'thiamin'},
 choline:{name:'胆碱',benefit:'参与细胞膜组成及神经信号相关过程。',boundary:'鸡蛋等食物是日常来源之一，配合多样饮食一起安排。',source:'choline'},
 iodine:{name:'碘',benefit:'是合成甲状腺激素所需的原料。',boundary:'海带碘含量差异大，并非越多越好；有相关疾病应遵循专业建议。',source:'iodine'}
};
const FOOD_FACTS={};
function foodFacts(ids,tags,why){for(const id of ids)FOOD_FACTS[id]={tags,why};}
foodFacts(['chicken','thigh','bass','cod','shrimp'],['protein'],'让主菜承担蛋白质的角色，烹饪时保留嫩感，比把肉做得干柴更容易长期吃下去。');
foodFacts(['beef'],['protein','iron'],'瘦牛肉提供蛋白质与铁；逆纹切片能改善口感，不需要大量油才能嫩。');
foodFacts(['pork'],['protein','thiamin'],'里脊是较瘦的猪肉部位，提供蛋白质和维生素 B1；切薄后快炒，兼顾熟透与口感。');
foodFacts(['egg'],['protein','choline'],'蛋白与蛋黄各有营养，蛋黄提供胆碱；不因为控制能量就机械地丢掉所有蛋黄。');
foodFacts(['tofu','driedTofu'],['protein','calcium'],'豆制品能分担部分肉类的角色，也提供与肉不同的软嫩或嚼劲。含钙量取决于凝固剂，不能一概称为高钙。');
foodFacts(['edamame','bean','soy'],['protein','fiber'],'豆类与谷物搭配能丰富植物性食物来源；豆浆不等于牛奶，未强化的豆浆不能默认有相同钙含量。');
foodFacts(['milk','yogurt'],['protein','calcium'],'奶类提供蛋白质和钙；根据口感选择无糖牛奶或酸奶，不把无糖等同于无限量。');
foodFacts(['fish'],['protein','omega3'],'三文鱼提供蛋白质及 EPA、DHA，鱼肉本身也含脂肪，额外烹调油可以少一些。');
foodFacts(['broccoli','pepper','redPepper','orange','bokchoy'],['vitaminC','fiber'],'增加蔬果来源与颜色；短时煮熟或快炒，兼顾口感，避免反复久煮。');
foodFacts(['carrot','pumpkin','sweet'],['vitaminA','fiber'],'橙黄色食材提供类胡萝卜素，也带来天然甜味；红薯仍要作为主食的一部分看待。');
foodFacts(['spinach'],['fiber','iron'],'菠菜提供蔬菜纤维和非血红素铁，但不能把它等同于补铁药；可搭配含维生素 C 的蔬果。');
foodFacts(['oats','rice','bread','noodle','bun'],['fiber','thiamin'],'全谷物或保留部分麸皮的主食增加食物多样性；白米与糙米混合，可能比强迫自己只吃粗粮更好坚持。');
foodFacts(['whiteRice','millet','potato','taro','yam','corn','wrapper'],['energy'],'主要承担主食和能量的角色，不要求每种主食都有突出的微量营养素；好消化、喜欢吃也有价值。');
foodFacts(['mushroom','woodEar','bamboo','napa','cabbage','celery','cucumber','luffa','winterMelon','radish','lotus','okra','eggplant','peas','tomato'],['fiber'],'提供不同的蔬菜口感和食物来源；菌菇的鲜味、笋的脆感，可以让少油盐的菜也有层次。');
foodFacts(['kelp'],['iodine','fiber'],'海带带来鲜味与不同质地；食用量适度，不将海带作为自行补碘的处方。');
foodFacts(['peanut','nuts','sesame','avocado'],['fiber'],'增加香味、口感和脂肪来源，少量点缀可以提升满足感；坚果与牛油果也计入整餐能量。');
function insightsFor(r){return (r.mainIngredients||Object.keys(r.ingredients)).filter(id=>FOOD_FACTS[id]).slice(0,3).map(id=>({id,name:FOODS[id][0],...FOOD_FACTS[id],facts:FOOD_FACTS[id].tags.map(tag=>({tag,...NUTRIENT_FACTS[tag]}))}));}
function cookingFor(r){return r.cooking||'按食材选择煮、蒸、煎、炒；油已计入食材用量。保留香气与口感，避免为了少油把食物做得难以下咽。营养损失受温度、时长和原料影响，不能仅凭做法名称判断整餐。';}
function lessonFor(r){return r.lesson||'先找主食、蛋白质和蔬果的角色，再问自己喜欢什么味道；可以换食材，保留搭配的结构。';}
Object.assign(SOURCES,{
 japan:{title:'日本农林水产省 · 乡土料理与荞麦面',url:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/6156/index.html',kind:'地域饮食背景，非本配方验证'},
 greece:{title:'Visit Greece · 希腊豆类与冬季汤食',url:'https://www.visitgreece.gr/experiences/gastronomy/traditional-cuisine/winter-soups',kind:'地域饮食背景，非本配方验证'},
 india:{title:'Incredible India · 印度饮食文化',url:'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla/food-guide-must-try-local-foods',kind:'地域饮食背景，非本配方验证'},
 spain:{title:'Spain.info · 西班牙传统菜肴',url:'https://www.spain.info/en/discover-spain/dishes-traditional-cuisine-spain/',kind:'地域饮食背景，非本配方验证'},
 morocco:{title:'Visit Morocco · 摩洛哥饮食',url:'https://www.visitmorocco.com/en/travel-info/food-drinks',kind:'地域饮食背景，非本配方验证'},
 gongbao:{title:'成都博物馆 · 宫保鸡丁的公案',url:'https://www.cdmuseum.com/wenhua/201903/196.html',kind:'经典菜背景，非此配方来源'}
});
foodFacts(['pasta','soba','pita','quinoa'],['fiber'],'作为谷物主食提供能量与一定纤维。荞麦面、皮塔与意面要核对小麦等配料，不能根据名字判断无麸质。');
foodFacts(['riceNoodle','tortilla','couscous'],['energy'],'承担主食和能量的角色。玉米饼或米粉也要查看制品配料，不因为地域或食材名字就默认适合所有忌口。');
foodFacts(['lentil','whiteBean','blackBean'],['protein','fiber'],'豆类提供植物蛋白质与纤维，做成炖菜、卷饼或暖沙拉都可以。熟豆和罐装豆按包装核对盐和过敏标签。');
foodFacts(['feta','parmesan'],['protein','calcium'],'奶酪带来鲜味与钙，也可能带来较多钠和脂肪；少量作调味，保留风味而不是堆满整盘。');
foodFacts(['redPepper','lemon','lime'],['vitaminC'],'增加蔬果来源与酸鲜口感；维生素 C 的保留与储存、加热有关，不承诺成菜精确含量。');
foodFacts(['zucchini','onion','leaves','beanSprout'],['fiber'],'提供不同质地与蔬菜来源；洋葱的甜香、豆芽的脆感能帮助形成好吃的搭配。');
for(const r of RECIPES){if(r.dishId==='classic1')r.sources.push('gongbao');}
