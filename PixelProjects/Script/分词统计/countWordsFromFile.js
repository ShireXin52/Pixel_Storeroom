const fs = require('fs');
const path = require('path');

/**
 * 分词统计函数
 * @param {string} inputString 要分析的字符串
 * @param {string[]} delimiters 分隔符数组
 * @returns {Object} 分词统计结果（词: 出现次数）
 */
function wordCount(inputString, delimiters) {
  // 创建正则表达式，匹配任意分隔符
  const regex = new RegExp(`[${delimiters.join('')}]+`);
  
  // 分割字符串并过滤空字符串
  const words = inputString.split(regex).filter(word => word.length > 0);
  
  // 统计词频
  const count = {};
  words.forEach(word => {
    count[word] = (count[word] || 0) + 1;
  });
  
  return count;
}

/**
 * 从文件读取内容并统计
 * @param {string} filePath 文件路径
 * @param {string[]} delimiters 分隔符数组
 */
function countWordsFromFile(filePath, delimiters) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const result = wordCount(content, delimiters);
    
    console.log('分词统计结果:');
    console.log('='.repeat(40));
    console.log(`文件: ${path.basename(filePath)}`);
    console.log(`分隔符: ${delimiters.join(' ')}`);
    console.log('='.repeat(40));
    
    // 按词频排序后输出
    Object.entries(result)
      .sort((a, b) => b[1] - a[1])
      .forEach(([word, count]) => {
        console.log(`${word}: ${count}次`);
      });
    
    console.log('='.repeat(40));
    const totalCount = Object.values(result).reduce((acc, cur) => acc + cur, 0);
    const differentCount = Object.keys(result).length;
    const tip = (totalCount === differentCount ? `总计: ${differentCount}个不同词语` : `总计: ${totalCount}个词语, ${differentCount}个不同词语`);
    console.log(tip);
  } catch (err) {
    console.error('处理文件时出错:', err.message);
  }
}

// 使用示例
const filePath = './text.txt';  // 文件路径
const delimiters = ['、', '；', '&', ';']; // 分隔符

countWordsFromFile(filePath, delimiters);