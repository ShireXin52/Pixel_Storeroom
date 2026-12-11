const fs = require("fs");
const path = require("path");

// 1. 获取并筛选PNG文件
const files = fs
  .readdirSync(process.cwd())
  .filter((file) => file.endsWith(".png") && /_\d+\.png$/i.test(file));

if (files.length === 0) {
  console.log("没有找到符合格式的文件（*_数字.png）");
  process.exit(0);
}

// 2. 解析文件信息并排序
const parsedFiles = files
  .map((file) => {
    const match = file.match(/^(.*?)_(\d+)\.png$/i);
    return {
      original: file,
      prefix: match[1],
      number: parseInt(match[2], 10),
      numString: match[2], // 保留原始数字字符串
    };
  })
  .sort((a, b) => a.number - b.number); // 按数字升序排序

// 3. 生成反转映射表
const reversedFiles = [...parsedFiles].reverse();

// 4. 先重命名为临时文件（避免冲突）
parsedFiles.forEach((file, index) => {
  const tempName = `temp_${index}_${file.original}`;
  fs.renameSync(file.original, tempName);
  file.tempName = tempName;
});

// 5. 执行最终重命名
parsedFiles.forEach((file, index) => {
  const target = reversedFiles[index];
  const newName = `${file.prefix}_${target.numString}.png`;

  if (file.original !== newName) {
    console.log(`重命名: ${file.original} -> ${newName}`);
    fs.renameSync(file.tempName, newName);
  } else {
    console.log(`跳过: ${file.original} (名称不变)`);
    fs.renameSync(file.tempName, file.original);
  }
});

console.log("重命名完成！");
