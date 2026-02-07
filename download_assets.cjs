const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');

const urls = [
"https://www.opexpark.co.jp/assets/img/layout/SGS_ISO-IEC_27001@2x.jpg",
"https://www.opexpark.co.jp/assets/img/layout/l-footer__logo@2x.png",
"https://www.opexpark.co.jp/assets/img/layout/l-header__logo@2x.png",
"https://www.opexpark.co.jp/assets/img/meta/apple-touch-icon.png",
"https://www.opexpark.co.jp/assets/img/meta/favicon.ico",
"https://www.opexpark.co.jp/assets/img/meta/ogp.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opedrive@pc@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opedrive@sp@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opelink@pc@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opelink@sp@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opexpark@pc@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-lowerLink/__thumb--opexpark@sp@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-squareImgLinks/__thumb--recruit@2x.jpg",
"https://www.opexpark.co.jp/assets/img/modules/p-squareImgLinks/__thumb--teams@2x.jpg",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--1@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--1@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--2@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--2@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--3@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--3@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--4@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__fill--4@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--1@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--1@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--2@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--2@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--3@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--3@sp.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--4@pc.png",
"https://www.opexpark.co.jp/assets/img/pages/top/p-topFvVisual__copy__stroke--4@sp.png",
"https://www.opexpark.co.jp/assets/img/icon/arw--white.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin--blue3.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin--grey.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin--white.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin-long--blue3.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin-long--white.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin-long.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-thin.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw-tryangle--blue3.svg",
"https://www.opexpark.co.jp/assets/img/icon/arw.svg",
"https://www.opexpark.co.jp/assets/img/icon/blank.svg",
"https://www.opexpark.co.jp/assets/img/icon/close.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Difference.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/DigitalTextbook.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Discussion.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Judgement.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/MultiScreenRecord.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Search.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Share.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/SimpleEditting.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Summarize.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Unedited.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Video.svg",
"https://www.opexpark.co.jp/assets/img/icon/features/Visualization.svg",
"https://www.opexpark.co.jp/assets/img/icon/play--white.svg",
"https://www.opexpark.co.jp/assets/img/icon/plus.svg",
"https://www.opexpark.co.jp/assets/img/icon/three-points.svg",
"https://www.opexpark.co.jp/assets/img/layout/l-modal__close.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-dtIconList/__item--analysis.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-dtIconList/__item--record.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-dtIconList/__item--save.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-earth/--large@after@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-earth/--large@before@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-earth/after@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-earth/before@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-effortVis/--type-arw@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-effortVis/--type-rings@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-googlemap/after@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-googlemap/after@hover@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-heading/--ico--white.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-heading/--ico.png",
"https://www.opexpark.co.jp/assets/img/modules/p-lineHoverImg/before@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-loadingCircle/__icon@after@pc.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-loadingCircle/__icon@after@sp.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-loadingLogo/before@2x.png",
"https://www.opexpark.co.jp/assets/img/modules/p-numCard/__icon--comment.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-numCard/__icon--search.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-numCard/__icon--switch.svg",
"https://www.opexpark.co.jp/assets/img/modules/p-numCard/__icon--visualization.svg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpHeader__nav__icon--howto.svg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpHeader__nav__icon--signup--sp.svg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpHeader__nav__icon--signup.svg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpKeyVisual@2x.jpg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpKeyVisual__bg--01.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpKeyVisual__bg--02.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-lpKeyVisual__bg--03.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-opelinkFigure@2x.jpg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-registerButton@2x--pc.jpg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/p-registerButton@2x--sp.jpg",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/t-product_lp__kv--pc.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/t-product_lp__kv--sp.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/t-product_lp__mask--pc.png",
"https://www.opexpark.co.jp/assets/img/pages/product_lp/t-product_lp__mask--sp.png",
// 追加: Canvas用テクスチャ (kv.jsの解析から推測または一般的な命名規則)
"https://www.opexpark.co.jp/assets/img/pages/top/kv/particle.png",
"https://www.opexpark.co.jp/assets/img/pages/top/kv/map.png"
];

const baseDir = '/home/user/webapp/public';

const downloadFile = (url) => {
  const parsedUrl = new URL(url);
  const localPath = path.join(baseDir, parsedUrl.pathname);
  const dir = path.dirname(localPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const file = fs.createWriteStream(localPath);
  https.get(url, (response) => {
    if (response.statusCode === 200) {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded: ${url}`);
      });
    } else {
      console.error(`Failed to download: ${url} (Status: ${response.statusCode})`);
      file.close();
      fs.unlinkSync(localPath);
    }
  }).on('error', (err) => {
    fs.unlinkSync(localPath);
    console.error(`Error downloading ${url}: ${err.message}`);
  });
};

urls.forEach(url => {
  downloadFile(url);
});
