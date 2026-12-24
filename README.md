# The World Is Still Becoming ｜ 世界尚未完成

[Visit the exhibition](https://mindfulserendipity.github.io/the-world-is-still-becoming/) · [进入中文展览](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh)

![Gold and blue trajectories from the exhibition cover](trace.webp)

Five interactive exhibitions in one album. Each has a direct entrance. Use **Next exhibition** in the top bar to let one exhibition affect the next. Returning to the tracklist opens a fresh encounter. You can switch between English and Chinese.

## 观展

在浏览器中打开站点。首页右上角可选中文和声音。点击「开始观展」从第一展出发，或从曲目表单独进入任一展。顶部「下一展」会把这一展的结果交给下一展。点中间的展名可以查看专辑手记。刷新页面或从曲目表重新进入会开始独立体验。

新作中，点击「进入展览」可直接操作。按键盘左右方向键或数字 1–5 切换作品。「三维漫游」提供另一种看法，可以拖动环顾、用滚轮沿廊道移动或以 WASD 行走。点「打开作品」进入对应的互动。点击展览内左上角返回该展入口。三维模式需要浏览器支持 WebGL 2。

| Track | English | 中文 |
| --- | --- | --- |
| 01 | [Before I Do](https://mindfulserendipity.github.io/the-world-is-still-becoming/#en/1) | [在我之前](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh/1) |
| 02 | [The Other Shapes of Time](https://mindfulserendipity.github.io/the-world-is-still-becoming/#en/2) | [时间曾经有别的形状](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh/2) |
| 03 | [The Sound of Absence](https://mindfulserendipity.github.io/the-world-is-still-becoming/#en/3) | [留白之声](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh/3) |
| 04 | [Everything Becomes an Author](https://mindfulserendipity.github.io/the-world-is-still-becoming/#en/4) | [生生｜万物互为作者](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh/4) |
| 05 | [Springs That Never Were](https://mindfulserendipity.github.io/the-world-is-still-becoming/#en/5) | [未曾发生的春天](https://mindfulserendipity.github.io/the-world-is-still-becoming/#zh/5) |

### 推荐的一次完整体验

1. 在第一展反复左右移动数秒，然后突然掉头。预测偏差会改变第二展的蜡盘与花瓣。
2. 在时间展通过地图靠近不同的作品，各停留片刻。六件装置前的停留时长会参与下一展的作曲。
3. 在留白展的第二幕「一首缺少七个音符的曲子」听原曲与变奏，触摸浅色琴键，决定哪些空白值得保留。第五幕可以单独听到留白。
4. 在「生生」拨弦，并在第四幕选择「演化规则」。用顶部「下一展」将规则带进花园。
5. 比较两棵树的规则，试几次降雨，挑选一颗光点，再为花园选择优化标准。最后一幕会出现落选的树。可以保存与读取 JSON 种子，下载 2400 × 2400 PNG 专辑封套，或点「带种子重访」返回第一展。
6. 若个别展览被跳过，其他展览仍可独立运行。封套中只为收到的记录标注相应数值。

互动只需鼠标或触摸，不需要账户资料、摄像头、麦克风或模型 API。运动预测采用在线更新的线性模型。时间展的虚构过去由本地叙事规则编排。留白展的风景、相册及音乐由程序绘制或合成。后两展的规则演化采用遗传编程。相册是虚构的插画。花园指标是艺术设定。展览内手记有更详细的解释。

## Running locally

Use a local HTTP server in the unzipped directory so modules and binary gallery files can load. In a terminal, run the following command from the directory containing index.html.

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/ or http://127.0.0.1:8000/#zh in a current browser. Use Ctrl+C to stop the server. For static hosting, upload the entire folder as one tree. Preserve relative URLs, the two subdirectories and the Three.js license. Serve JS as JavaScript and allow same-origin frames. There is no build or dependency installation step.

## Source guide

- index.html, album.css, album.js — cover, language, links, audio, and exhibition handoffs.
- gallery.html, gallery.css, gallery.js — interface and scene selection for tracks 01, 03 and 05.
- catalogue.js — English and Chinese wall texts and technical notes.
- paint.js, works.js, walk.js, print.js — procedural artwork, interactions, WebGL gallery and personal sleeve.
- time/ and sheng/ — album editions of the two original exhibitions. Each has its own README. The additions in relay.js link the works. The original hosted projects remain separate.
- sheng/rules.js — the genetic programming experiment shared between tracks 04 and 05.
- three.module.min.js and THREE-LICENSE.txt — Three.js r160, distributed under the MIT license.

The browser keeps the current visit in memory. The two garden experiences can store seeds on this device. There is no multi-user server. The downloaded JSON is a reusable specimen, not a recording of pointer movements.
