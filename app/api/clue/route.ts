import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 随机选择一个常见词作为答案
    const commonWords = ['time', 'water', 'music', 'light', 'power', 'world', 'house', 'money', 'story', 'night'];
    const word = commonWords[Math.floor(Math.random() * commonWords.length)];
    
    // 使用 Datamuse API 获取定义作为线索
    const response = await fetch(`https://api.datamuse.com/words?sp=${word}&md=d&max=1`);
    const data = await response.json();
    
    if (data.length > 0 && data[0].defs) {
      const definition = data[0].defs[0].replace(/^[a-z]\t/, ''); // 移除词性标记
      return NextResponse.json({ 
        clue: definition,
        answer: word,
        length: word.length
      });
    }
    
    // 备用线索
    return NextResponse.json({ 
      clue: `A common English word with ${word.length} letters`,
      answer: word,
      length: word.length
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch clue' }, { status: 500 });
  }
}
