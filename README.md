# 冷思成 · 个人作品集

独立静态网站。暗色档案 / 编辑设计方向，内容为真实简历与课程作品。

线上地址：<https://sichengleng.github.io/leng-sicheng-portfolio/>

## 本地预览

```bash
python -m http.server 8765
```

打开 `http://127.0.0.1:8765/`。

## 部署

把本目录**全部内容**上传到一个 GitHub 仓库根目录，开启 Pages（`main` / `/root`）。  
所有资源为相对路径；`index.html` 必须在仓库根。

## 结构

- `index.html`：首页 + 案例路由（`#work/page8`、`#work/histopad`、`#work/looking`；实践档案 `#archive/...`）
- `game/index.html`：《第八页》可玩单文件版
- `assets/`：作品图、档案封面、CV、字体
- `cv.html`：可打印简历源文件；PDF 在 `assets/cv/Leng_Sicheng_CV.pdf`

## 交互

- 十字准星光标 + 实时坐标；悬停作品时放大为“打开文件”
- 在作品列表/实践档案上移动：档案卡掉落、旋转、淡出
- 顶部 `INDEX` 全屏目录；作品列表跟随预览；`R` 随机抽案例
- 卡牌扇、HistoPad 三态切换、观看练习标本缩放

## 注意

- 《第八页》含闪烁与突然音效，建议桌面 Chrome / Edge。
- HistoPad 实拍与博物馆对象照片版权归原机构/拍摄者，仅用于课程作品集。
- 邮箱：sichengleng@ln.hk
