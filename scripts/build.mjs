// Minecraft データパック用 ZIP を dist/ に出力する ( ルートに pack.mcmeta と data/ が並ぶ形 )
import { createWriteStream, existsSync, mkdirSync, statSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import archiver from "archiver";

// ESM では __dirname が無いので、スクリプトのディレクトリからリポジトリルートを求める
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distDir = join(root, "dist");
const zipPath = join(distDir, "open-water-detector.zip");

mkdirSync(distDir, { recursive: true });
// 同名 ZIP があれば上書きできるよう先に削除
if (existsSync(zipPath)) {
  unlinkSync(zipPath);
}

const output = createWriteStream(zipPath);
const archive = archiver("zip", { zlib: { level: 9 } });

await new Promise((resolve, reject) => {
  output.on("close", () => resolve());
  output.on("error", reject);
  archive.on("error", reject);
  archive.pipe(output);

  // アーカイブ先頭に pack.mcmeta と data/ ( ゲームが期待するデータパック構造 )
  archive.file(join(root, "pack.mcmeta"), { name: "pack.mcmeta" });
  archive.directory(join(root, "data"), "data");

  // 任意同梱 ( 存在する場合のみ )
  for (const name of ["README.md", "LICENSE"]) {
    const filePath = join(root, name);
    if (existsSync(filePath)) {
      archive.file(filePath, { name });
    }
  }

  archive.finalize();
});

const bytes = statSync(zipPath).size;
console.log(`Built: ${zipPath} (${bytes} bytes)`);
