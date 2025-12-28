import React, { useState } from 'react';
import { BookOpen, RefreshCw, Send, FileText, Layout, Feather } from 'lucide-react';

function App() {
  const [topic, setTopic] = useState('');
  const [wordCount, setWordCount] = useState(800);
  const [genre, setGenre] = useState('记叙文');
  const [outline, setOutline] = useState('');
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('outline');

  const genres = ['记叙文', '议论文', '说明文', '描写文'];

  // 生成指定长度的段落
  const generateParagraph = (base: string, targetLength: number) => {
    const avgCharPerWord = 2; // 假设每个汉字算一个词
    const currentLength = base.length;
    const targetCharCount = Math.floor(targetLength * avgCharPerWord);

    if (currentLength >= targetCharCount) {
      return base.slice(0, targetCharCount);
    }

    // 需要添加的内容
    const fillers = [
      '这让我不禁深思。',
      '这是一个值得探讨的问题。',
      '这种现象值得我们关注。',
      '这给我们带来了很多启示。',
      '这需要我们认真思考。',
      '这对我们很有帮助。',
      '这种体验让人难忘。',
      '这种感觉非常特别。'
    ];

    let result = base;
    while (result.length < targetCharCount) {
      const filler = fillers[Math.floor(Math.random() * fillers.length)];
      result += filler;
    }

    return result;
  };

  const generateEssay = () => {
    if (wordCount < 300) {
      alert('字数不能少于300字');
      return;
    }
    
    setIsGenerating(true);
    setTimeout(() => {
      // 根据不同文体生成不同的大纲模板
      let outlineText = '';
      if (genre === '记叙文') {
        outlineText = `${topic}\n\n一、开头\n    描绘环境氛围，引出事件\n    交代时间地点人物\n\n二、主体\n    1. 事件经过\n       - 详细描写场景\n       - 人物对话与心理\n    \n    2. 事件高潮\n       - 情节转折\n       - 细腻描写\n    \n    3. 事件结局\n       - 结果呈现\n       - 情感升华\n\n三、结尾\n    总结感悟\n    深化主题`;
      } else if (genre === '议论文') {
        outlineText = `${topic}\n\n一、引言\n    提出论点\n    引发思考\n\n二、论证\n    1. 论据一\n       - 事实论据\n       - 详细分析\n    \n    2. 论据二\n       - 理论支持\n       - 实例说明\n    \n    3. 论据三\n       - 反向论证\n       - 总结归纳\n\n三、结论\n    重申观点\n    展望未来`;
      } else if (genre === '说明文') {
        outlineText = `${topic}\n\n一、引言\n    说明对象概述\n    提出说明重点\n\n二、主体\n    1. 基本特征\n       - 形态结构\n       - 功能作用\n    \n    2. 工作原理\n       - 运行机制\n       - 具体过程\n    \n    3. 实际应用\n       - 使用方法\n       - 注意事项\n\n三、总结\n    归纳要点\n    实用价值`;
      } else {
        outlineText = `${topic}\n\n一、开篇\n    总体印象\n    描写角度\n\n二、主体\n    1. 外形特征\n       - 整体轮廓\n       - 细节刻画\n    \n    2. 神态特征\n       - 动态描写\n       - 静态刻画\n    \n    3. 环境烘托\n       - 空间描绘\n       - 氛围营造\n\n三、结尾\n    总体评价\n    情感升华`;
      }

      setOutline(outlineText);

      // 计算每个部分的大致字数
      const introLength = Math.floor(wordCount * 0.2); // 开头占20%
      const bodyLength = Math.floor(wordCount * 0.6);  // 主体占60%
      const conclusionLength = Math.floor(wordCount * 0.2); // 结尾占20%

      // 根据主题和文体生成相应的内容
      let contentIntro = '';
      let contentBody = '';
      let contentConclusion = '';

      if (genre === '记叙文') {
        contentIntro = generateParagraph(
          `    那是一个${['温暖的春日', '清爽的夏夜', '金黄的秋天', '寒冷的冬晨'][Math.floor(Math.random() * 4)]}，${topic}这个经历让我至今难忘。`,
          introLength
        );
        contentBody = generateParagraph(
          `    记得那天，${['阳光温柔地洒在窗台上', '晚风轻轻拂过脸庞', '落叶缓缓飘落在肩头', '雪花无声地降落在大地上'][Math.floor(Math.random() * 4)]}。这个看似平常的时刻，却带给了我不平凡的感悟。\n\n    在这个过程中，我深深体会到了${topic}的重要性。就像人生中的每一次经历，都是一次成长的机会，都让我们变得更加成熟。\n\n    通过这次经历，我明白了一个道理：${topic}不仅仅是一个简单的概念，更是一种人生的智慧。它教会我们要用心感受生活，勇敢面对挑战。`,
          bodyLength
        );
        contentConclusion = generateParagraph(
          `    这次经历，让我对${topic}有了全新的认识。生活中的每一个瞬间都值得珍惜，每一次感悟都让我们更加坚强。`,
          conclusionLength
        );
      } else if (genre === '议论文') {
        contentIntro = generateParagraph(
          `    在当今社会，${topic}已成为一个不容忽视的话题。它不仅关系到个人发展，更影响着整个社会的进步。`,
          introLength
        );
        contentBody = generateParagraph(
          `    首先，我们要认识到${topic}的重要性。从历史的角度来看，任何一个重大的社会进步都离不开这个核心要素。\n\n    其次，${topic}在现代社会中扮演着越来越重要的角色。无论是个人成长还是社会发展，都需要我们正确认识和把握这个问题。\n\n    最后，我们还要看到${topic}背后的深层含义。它不仅是一个简单的现象，更是社会发展的重要推动力。`,
          bodyLength
        );
        contentConclusion = generateParagraph(
          `    综上所述，${topic}是一个需要我们认真对待和深入思考的问题。只有正确认识和把握这个问题，我们才能在未来的发展中占据主动。`,
          conclusionLength
        );
      } else if (genre === '说明文') {
        contentIntro = generateParagraph(
          `    ${topic}是一个值得我们深入了解的话题。本文将从多个角度对其进行详细说明。`,
          introLength
        );
        contentBody = generateParagraph(
          `    首先，让我们了解${topic}的基本概念。它是一个包含多个层面的复杂系统，需要我们从不同角度进行分析。\n\n    其次，${topic}的运作机制也值得我们关注。通过对其工作原理的深入了解，我们可以更好地把握其核心要素。\n\n    最后，${topic}在实际应用中也有许多需要注意的地方。只有正确理解和运用，才能发挥其最大价值。`,
          bodyLength
        );
        contentConclusion = generateParagraph(
          `    通过以上说明，我们对${topic}有了更全面的认识。希望这些内容能够帮助大家更好地理解和运用这个概念。`,
          conclusionLength
        );
      } else {
        contentIntro = generateParagraph(
          `    站在${topic}面前，我被眼前的景象深深吸引。这是一幅值得细细品味的画面。`,
          introLength
        );
        contentBody = generateParagraph(
          `    从整体来看，${topic}给人一种独特的视觉感受。无论是其形态还是色彩，都令人印象深刻。\n\n    仔细观察，${topic}的每一个细节都充满魅力。那些细微的变化和独特的特征，都在诉说着它的故事。\n\n    在不同的光线下，${topic}呈现出不同的神态。这种变化无常的美感，让人不禁驻足观赏。`,
          bodyLength
        );
        contentConclusion = generateParagraph(
          `    观察${topic}的过程，不仅是一次视觉的享受，更是一次心灵的沟通。它让我们看到了美的多样性和生命的奇妙。`,
          conclusionLength
        );
      }

      const contentText = `    ${topic}\n\n${contentIntro}\n\n${contentBody}\n\n${contentConclusion}`;
      setContent(contentText);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&q=80&w=3337&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'soft-light',
      }}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-8 bg-white bg-opacity-90 p-4 rounded-full shadow-lg transform hover:scale-105 transition-transform">
            <Feather className="w-8 h-8 text-pink-500 mr-2" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              作文生成助手
            </h1>
          </div>

          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-6 border border-pink-100">
            <div className="mb-6">
              <label className="block text-lg font-medium text-gray-700 mb-2">
                作文主题
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-colors"
                placeholder="请输入作文主题"
              />
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">
                  字数要求
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={wordCount}
                    onChange={(e) => setWordCount(Number(e.target.value))}
                    className="w-full px-4 py-3 border-2 border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-colors"
                    min="300"
                    max="2000"
                    step="100"
                  />
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                    最少300字
                  </span>
                </div>
                {wordCount < 300 && (
                  <p className="mt-2 text-sm text-red-500">
                    字数不能少于300字
                  </p>
                )}
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">
                  文章类型
                </label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-colors"
                >
                  {genres.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={generateEssay}
              disabled={!topic || isGenerating || wordCount < 300}
              className="w-full bg-gradient-to-r from-pink-500 to-orange-500 text-white py-4 px-6 rounded-xl hover:from-pink-600 hover:to-orange-600 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-6 h-6 mr-2 inline animate-spin" />
                  生成中...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6 mr-2 inline" />
                  开始创作
                </>
              )}
            </button>
          </div>

          {(outline || content) && (
            <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-pink-100">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveTab('outline')}
                  className={`flex items-center px-6 py-3 rounded-xl transition-all transform hover:scale-105 ${
                    activeTab === 'outline'
                      ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg'
                      : 'bg-pink-50 text-gray-600 hover:bg-pink-100'
                  }`}
                >
                  <Layout className="w-5 h-5 mr-2" />
                  作文大纲
                </button>
                <button
                  onClick={() => setActiveTab('content')}
                  className={`flex items-center px-6 py-3 rounded-xl transition-all transform hover:scale-105 ${
                    activeTab === 'content'
                      ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg'
                      : 'bg-pink-50 text-gray-600 hover:bg-pink-100'
                  }`}
                >
                  <FileText className="w-5 h-5 mr-2" />
                  作文内容
                </button>
              </div>

              {activeTab === 'outline' ? (
                <div className="bg-pink-50 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                    作文大纲
                  </h2>
                  <pre className="whitespace-pre-wrap font-mono text-gray-700 text-sm leading-relaxed">
                    {outline}
                  </pre>
                </div>
              ) : (
                <div className="bg-pink-50 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                    作文内容
                  </h2>
                  <div className="prose max-w-none">
                    <pre className="whitespace-pre-wrap font-serif text-gray-700 text-base leading-relaxed">
                      {content}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;