/* island cam — 10-Language Localization Engine (matches AppLanguage.supportedLocalizationCodes)
 * Supported: en, zh-Hans, zh-Hant, ja, ko, es, fr, de, it, pt-BR
 */
(function () {
  const SUPPORTED = [
    { code: 'en', label: 'English' },
    { code: 'zh-Hans', label: '简体中文' },
    { code: 'zh-Hant', label: '繁體中文' },
    { code: 'ja', label: '日本語' },
    { code: 'ko', label: '한국어' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
    { code: 'it', label: 'Italiano' },
    { code: 'pt-BR', label: 'Português' },
  ];

  const T = {
    en: {
      brand: 'island cam',
      nav_overview: 'Overview',
      nav_features: 'Features',
      nav_privacy: 'Privacy',
      nav_support: 'Support',
      nav_home: 'Home',
      nav_privacy_full: 'Privacy Policy',
      footer_note: '© 2026 island cam. Crafted for iPhone.',

      // Index
      idx_title: 'island cam — Dynamic Island Instant Film Camera',
      idx_eyebrow: 'DYNAMIC ISLAND · INSTANT FILM CAMERA',
      idx_h1_html: 'Dynamic Island,<br /><span class="serif-amber">Now a Polaroid.</span>',
      idx_lead: 'Take a photo and a print slides out of the island. Shake your iPhone and the picture develops. Write on it, add 3D stickers, change the frame, and lay your prints out on an analog desk.',
      idx_cta_store: 'Available on the App Store',
      idx_cta_privacy: 'On-Device Privacy',
      idx_gallery_eyebrow: 'BRUSHED SILVER EDITION',
      idx_gallery_title_html: 'Keep the shutter, the print, and the wait.',
      idx_gallery_desc: 'Swipe through every detail of island cam — crafted for iPhone and Dynamic Island.',
      idx_f1_kicker: '01 · SHOOTING',
      idx_f1_title: 'Pull down, dial, snap.',
      idx_f1_b1: 'The Dynamic Island opens smoothly into a live viewfinder, then ejects an instant print from its slot.',
      idx_f1_b2: 'Spin the haptic metal dial through 23 classic film stocks — processed entirely on your iPhone.',
      idx_f1_b3: 'Shoot Live Photos or import existing shots from your library into mini, SQUARE, and WIDE prints.',
      idx_f2_kicker: '02 · AFTER THE SHOT',
      idx_f2_title: 'Shake to develop. Make it yours.',
      idx_f2_b1: 'Watch authentic chemical fog clear as you shake — or track developing progress right on your Lock Screen.',
      idx_f2_b2: 'Sign prints with felt-tip markers, add EXIF metadata stamps, switch across 20 paper frames, and layer 48 tactile 3D stickers.',
      idx_f2_b3: 'Curate prints on your analog desk, organize albums, and export 9:16 Story collages in one tap.',
      idx_f3_kicker: '03 · THE CAMERA ITSELF',
      idx_f3_title: '12 tactile skins. Synced icons.',
      idx_f3_b1: 'Starts free with Brushed Silver, Island Red, and Clay White — plus pebbled leather, brushed titanium gold, and pastel editions.',
      idx_f3_b2: 'Your Home Screen App Icon and widgets automatically follow the camera finish you pick.',
      idx_f4_kicker: '04 · 100% ON-DEVICE PRIVACY',
      idx_f4_title: 'Your photos never leave your iPhone.',
      idx_f4_b1: 'No account required, no developer servers, no third-party analytics, and zero background library scanning.',
      idx_f4_b2: 'Location is off by default and only written into an exported photo if you explicitly enable it in Settings.',
      idx_pro_eyebrow: 'FREE TO SHOOT · ISLAND CAM+',
      idx_pro_title: 'Start shooting free. Unlock everything with island cam+.',
      idx_pro_p1: 'You can shoot, develop, write, and organize your desk without a subscription. Additional film stocks, designer frames, 3D sticker packs, collector camera skins, Live Photos, WIDE prints, and collages unlock with island cam+.',
      idx_pro_p2: 'Available in weekly, monthly, quarterly, or yearly plans through the App Store. The yearly plan includes a 3-day free trial, and Family Sharing is supported.',
      idx_pro_btn1: 'Help & FAQ',
      idx_pro_btn2: 'Read Privacy Policy',

      // Privacy
      prv_title: 'Privacy Policy — island cam',
      prv_eyebrow: 'LEGAL · ON-DEVICE PRIVACY',
      prv_h1: 'Privacy Policy',
      prv_meta: 'island cam · Effective date: 8 December 2026',
      prv_toc_title: 'On This Page',
      toc_photos: 'Photos & Collages',
      toc_camera: 'Camera',
      toc_library: 'Photo Library',
      toc_location: 'Location',
      toc_subs: 'Subscriptions & Refunds',
      toc_widgets: 'Widgets & Lock Screen',
      toc_notdo: "What We Don't Do",
      toc_children: 'Children & Changes',
      toc_contact: 'Contact',
      prv_body_html: `
        <div class="callout-box">
          <p><strong>Short version:</strong> island cam is an on-device instant camera. It has no user account, does not sell your information, does not use third-party analytics or ad trackers, and does not upload your photos to any server operated by the developer.</p>
        </div>
        <p>This policy describes how the <strong>island cam</strong> iPhone app handles information. island cam is an on-device instant camera. It has no user account, and it does not upload your photos to a server operated by the developer.</p>
        <h2 id="photos">Photos, drawings, and collages</h2>
        <p>Photos you take, pictures you import, drawings, stickers, frames, albums, and collages are stored on your iPhone, including storage shared with the island cam widgets on that device.</p>
        <p>They are not sent to the developer. They leave the device only when you export to Photos, use the system share sheet, or otherwise choose to send a file somewhere else. What the receiving app or service does with that file is covered by its own policy.</p>
        <p>Deleting island cam removes the copies stored in the app. Photos you already saved to the Photos app remain there until you delete them.</p>
        <h2 id="camera">Camera</h2>
        <p>The camera is used to take pictures and Live Photos. Camera images are processed on the device to apply film looks and to build the Polaroid.</p>
        <h2 id="library">Photo library</h2>
        <p>If you allow it, island cam can read pictures you pick so they can be printed as Polaroids, used as stickers, or used as a desk background. If you allow it, the app can save a print or collage into Photos when you export.</p>
        <p>The app does not scan your library in the background.</p>
        <h2 id="location">Location</h2>
        <p>Location is off unless you turn on location recording in Settings. When it is on, the app requests access only while it is in use, takes an occasional reading, and can store that place with the print. An exported photo includes that place only so it can appear on the Photos map.</p>
        <p>The app does not track your location over time and does not send location to the developer.</p>
        <h2 id="subscriptions">Subscriptions</h2>
        <p><strong>island cam+</strong> is an optional auto-renewable subscription sold and billed by Apple. You can take photos without it. Additional films, frames, camera themes, Live Photos, collages, and other member features unlock while a subscription is active.</p>
        <p>Plans are weekly, monthly, every three months, or yearly. The yearly plan includes a 3-day free trial. The price on the purchase screen is the price Apple charges, in the currency of your App Store account. Family Sharing is supported: members of the purchaser's Apple family group can use island cam+ while that subscription is active. The charge stays on the purchaser's Apple ID.</p>
        <h3>Payment</h3>
        <p>Apple processes the payment. The developer does not receive your card number, billing address, or Apple ID password, and does not run a server that receives your receipts. On your iPhone, the app reads the subscription status from Apple to decide which features are unlocked. That check stays on the device.</p>
        <h3>Renewal</h3>
        <p>Payment is charged to your Apple ID when you confirm the purchase. A plan renews for the same length of time unless you cancel at least 24 hours before the current period ends. Apple charges the renewal to the same Apple ID within 24 hours before the period ends. The yearly free trial lasts 3 days; unless canceled at least 24 hours before it ends, Apple charges the yearly price.</p>
        <h3>How to cancel</h3>
        <p>Canceling stops the next renewal. Deleting island cam does not cancel the subscription. On an iPhone: <strong>Settings &gt; your name &gt; Subscriptions &gt; island cam &gt; Cancel Subscription</strong>. You can also manage subscriptions in the App Store.</p>
        <h3>Refunds</h3>
        <p>Refunds for App Store purchases are decided by Apple. To request a refund, sign in at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>, select the island cam charge, and choose <strong>Request a refund</strong>. Apple's official guides: <a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Cancel a subscription</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Request a refund</a>.</p>
        <h3>Restore</h3>
        <p>Open <strong>Settings &gt; Restore Purchases</strong> inside island cam (or on the subscription screen) using the Apple ID that purchased island cam+ or shares it via Family Sharing. Restoring never starts a new charge.</p>
        <h2 id="widgets">Widgets and the Lock Screen</h2>
        <p>Widgets and the developing-photo Live Activity read information already stored on your device, such as a recent print or development progress. That information is not uploaded by the app.</p>
        <h2 id="not-do">What the app does not do</h2>
        <ul>
          <li>It does not ask you to create an account.</li>
          <li>It does not sell your information.</li>
          <li>It does not use advertising identifiers or third-party analytics.</li>
          <li>It does not upload your camera roll.</li>
        </ul>
        <p>Apple may still collect information under Apple's own privacy policy when you download the app, pay for a subscription, or use iOS features.</p>
        <h2 id="children">Children</h2>
        <p>island cam is not directed at children under 13, and the developer does not knowingly collect personal information from them through the app.</p>
        <h2>Changes</h2>
        <p>If this policy changes, the updated version will be posted with a new effective date.</p>
        <h2 id="contact">Contact</h2>
        <p>Questions about this policy can be sent to <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      // Support
      sup_title: 'Support — island cam',
      sup_eyebrow: 'SUPPORT & HELP CENTER',
      sup_h1: 'How can we help?',
      sup_lead: 'Quick answers for shooting, developing, offer codes, subscriptions, and privacy — or email us directly anytime.',
      faq1_q: 'How do I open the camera, switch films, or zoom?',
      faq1_a_html: 'Tap or pull down directly from the Dynamic Island (or top logo bar) to expand the camera. Spin the metal gear wheel underneath the viewfinder to switch across 23 film stocks, drag horizontally on the viewfinder to switch between mini / SQUARE / WIDE formats, and drag vertically to zoom smoothly.',
      faq2_q: 'How do I redeem an App Store Offer Code?',
      faq2_a_html: 'Open <strong>Settings</strong> inside island cam (gear icon at top-left) and tap <strong>Redeem Code</strong> under the Membership section—or tap <strong>Redeem Code</strong> at the bottom of the island cam+ screen—to open Apple’s native redemption sheet.',
      faq3_q: 'How do I restore purchases or use Family Sharing?',
      faq3_a_html: 'Open <strong>Settings &gt; Restore Purchases</strong> (or tap Restore Purchases on the island cam+ screen) while signed in with the purchasing Apple ID or an Apple ID in the same Family Sharing group. Restoring never creates a new charge.',
      faq4_q: 'How do I cancel my subscription or request a refund?',
      faq4_a_html: '<p>Subscriptions and billing are handled directly by Apple. Deleting the app does not cancel a subscription.</p><ol><li>To cancel: open iPhone <strong>Settings &gt; your name &gt; Subscriptions &gt; island cam &gt; Cancel Subscription</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple guide</a>).</li><li>To request a refund: visit <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>, select the charge, and choose <strong>Request a refund</strong> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Apple refund steps</a>).</li></ol>',
      faq5_q: 'Where are my photos stored? Are they uploaded anywhere?',
      faq5_a_html: 'Every photo, drawing, sticker, and collage stays 100% on your iPhone. island cam has no account and no developer servers. Remember to export favorite prints to Apple Photos before uninstalling the app. See our <a href="privacy.html">Privacy Policy</a> for details.',
      sup_contact_kicker: 'DIRECT EMAIL SUPPORT',
      sup_contact_desc: 'Found a bug, have a film stock request, or need help with an order? Write to us anytime.',
      sup_email_btn: 'Email Support',
      sup_copy_btn: 'Copy Address',
      sup_copied: 'Copied ✓',
    },

    'zh-Hans': {
      brand: '小岛相机',
      nav_overview: '产品介绍',
      nav_features: '功能亮点',
      nav_privacy: '隐私协议',
      nav_support: '技术支持',
      nav_home: '首页',
      nav_privacy_full: '隐私协议',
      footer_note: '© 2026 island cam · 小岛相机',

      idx_title: '小岛相机 — 灵动岛拍立得胶片相机',
      idx_eyebrow: '灵动岛 · 实体感拍立得胶片相机',
      idx_h1_html: '把灵动岛变成<br /><span class="serif-amber">一台会吐片的拍立得</span>',
      idx_lead: '按下快门，相纸从灵动岛的槽口里滑出来。摇一摇，画面慢慢显影。写字、贴 3D 贴纸、换纸感相框，再把它们摊在暗房桌面上拼成一张图。',
      idx_cta_store: '前往 App Store 搜索下载',
      idx_cta_privacy: '查看隐私协议',
      idx_gallery_eyebrow: '拉丝银默认质感 · 免会员畅拍',
      idx_gallery_title_html: '不是参数堆叠的专业相机，<br />只留下拍立得最动人的那一刻。',
      idx_gallery_desc: '左右滑动预览拉丝银实机界面：灵动岛取景、摇晃显影、23 款胶片与桌面拼图。',
      idx_f1_kicker: '01 · 拍摄仪式感',
      idx_f1_title: '灵动岛展开即取景，按下快门即吐片',
      idx_f1_b1: '轻点或下拉灵动岛即刻展开实时取景框，拍完由槽口缓缓吐出相纸。',
      idx_f1_b2: '拨动机械金属齿轮切换 23 款经典胶片色彩，全部在手机本地实时完成。',
      idx_f1_b3: '支持实况照片，也可随时导入相册照片洗印成 mini / SQUARE / WIDE 三种幅面。',
      idx_f2_kicker: '02 · 拍完之后',
      idx_f2_title: '摇一摇慢慢显影，手账与拼图随心创作',
      idx_f2_b1: '摇晃手机加速化学雾感消散，锁屏与灵动岛实时活动同步展示显影进度。',
      idx_f2_b2: '用原生马克笔写字涂鸦，切换 20 款真实纸感相框，搭配 48 枚立体 3D 贴纸与 EXIF 铭牌。',
      idx_f2_b3: '将成片陈列在暗房桌面上，分组整理相册，或一键生成高清散落桌面拼图分享。',
      idx_f3_kicker: '03 · 机身外观与图标',
      idx_f3_title: '拉丝银默认免会员，12 款材质随心换',
      idx_f3_b1: '默认免费配备「拉丝银」「经典朱红」「奶油白」，另有荔枝纹皮革、拉丝钛金等 12 款机身可选。',
      idx_f3_b2: '切换机身颜色时，桌面 App 图标与主屏幕/锁屏小组件自动同步同一套视觉色盘。',
      idx_f4_kicker: '04 · 100% 本地隐私',
      idx_f4_title: '不设账号，不传云端，照片只属于你',
      idx_f4_b1: '无需注册登录，不上传开发者服务器，无广告追踪，也不会在后台扫描你的系统相册。',
      idx_f4_b2: '拍摄定位默认关闭，仅当你主动开启并导出照片时，才写入照片供相册地图查看。',
      idx_pro_eyebrow: '免费开拍 · ISLAND CAM+',
      idx_pro_title: '基础拍摄永久免费，随时升级 island cam+',
      idx_pro_p1: '基础拍立得拍摄、显影体验、经典胶片与拉丝银机身均可直接使用。更多胶片、相框、3D 贴纸、收藏机身、实况照片、WIDE 宽幅与进阶拼图由 island cam+ 解锁。',
      idx_pro_p2: '支持周、月、季或年订阅（年度含 3 天免费试用），通过 App Store 安全结算并支持 Apple 家庭共享。',
      idx_pro_btn1: '使用帮助与常见问题',
      idx_pro_btn2: '阅读完整隐私协议',

      prv_title: '隐私政策 — 小岛相机',
      prv_eyebrow: '法律声明 · 本地隐私保护',
      prv_h1: '隐私政策',
      prv_meta: 'island cam（小岛相机） · 生效日期：2026 年 12 月 8 日',
      prv_toc_title: '目录导航',
      toc_photos: '照片、涂鸦与拼图',
      toc_camera: '摄像头权限',
      toc_library: '系统相册',
      toc_location: '位置信息',
      toc_subs: '订阅、续费与退款',
      toc_widgets: '小组件与锁屏',
      toc_notdo: '我们绝不收集',
      toc_children: '儿童隐私与变更',
      toc_contact: '联系我们',
      prv_body_html: `
        <div class="callout-box">
          <p><strong>核心承诺：</strong>island cam（小岛相机）是一款 100% 本地运行的拍立得相机。无需注册账号、绝不出售您的信息、无第三方统计与广告追踪，也不会将您的照片上传到开发者服务器。</p>
        </div>
        <p>本隐私政策说明 <strong>island cam（小岛相机）</strong> iPhone 应用如何处理您的信息。小岛相机是一款端侧本地拍立得应用，不设用户账号，也不会将您的照片上传至开发者运营的任何服务器。</p>
        <h2 id="photos">照片、涂鸦与拼图</h2>
        <p>您拍摄的照片、导入的图片、手写涂鸦、贴纸、相框、相册和拼图均仅保存在您自己的 iPhone 本地（包括与本机小组件共享的本地存储空间）。</p>
        <p>上述内容不会发送给开发者，仅在您主动选择导出到系统「照片」、调用系统分享菜单或自行发送给其他应用时才会离开本应用。卸载小岛相机将清除应用内保存的副本；已保存到系统「照片」的图片将继续保留。</p>
        <h2 id="camera">摄像头</h2>
        <p>摄像头仅用于拍摄照片与实况照片，所有色彩与拍立得相纸处理均在设备本地完成。</p>
        <h2 id="library">系统相册</h2>
        <p>获得授权后，小岛相机仅读取您主动挑选的图片用于洗印、贴纸或桌布，或在您导出时保存到系统「照片」。应用绝不在后台扫描您的相册。</p>
        <h2 id="location">位置信息</h2>
        <p>位置记录默认关闭，仅在您于设置中主动开启后生效，且仅写入导出照片便于相册地图展示，不会持续追踪或上传位置。</p>
        <h2 id="subscriptions">订阅与付款（island cam+）</h2>
        <p><strong>island cam+</strong> 是通过 Apple App Store 提供的可选自动续期订阅服务。提供周、月、季、年订阅（年度含 3 天免费试用），支持 Apple 家庭共享。所有付款与账单由 Apple 直接处理，开发者无法获取您的支付信息。</p>
        <h3>如何取消订阅</h3>
        <p>卸载 App 不会取消订阅。请前往 iPhone <strong>设置 &gt; 顶部您的姓名 &gt; 订阅 &gt; island cam &gt; 取消订阅</strong>。到期前至少 24 小时取消即可停止下期续费。</p>
        <h3>申请退款与恢复购买</h3>
        <p>退款由 Apple 独立审核，请前往 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> 提交退款申请（参考：<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">取消订阅</a> / <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">申请退款</a>）。如需恢复已购会员，请在 App 设置中点击<strong>恢复购买</strong>。</p>
        <h2 id="widgets">小组件与锁屏实时活动</h2>
        <p>桌面小组件与显影实时活动仅读取本机已存储的数据，不会上传至外部服务器。</p>
        <h2 id="not-do">我们绝不做的事</h2>
        <ul>
          <li>不要求注册或登录账号。</li>
          <li>不出售任何用户信息。</li>
          <li>不接入广告标识符或第三方行为分析 SDK。</li>
          <li>不上传您的相册内容。</li>
        </ul>
        <h2 id="children">儿童隐私与政策更新</h2>
        <p>本应用并非面向 13 岁以下儿童设计。如本政策发生更新，我们将在本页面公布新版本与生效日期。</p>
        <h2 id="contact">联系我们</h2>
        <p>如有任何疑问，请发送邮件至 <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>。</p>`,

      sup_title: '技术支持 — 小岛相机',
      sup_eyebrow: '官方技术支持与帮助中心',
      sup_h1: '遇到问题？我们来帮忙',
      sup_lead: '涵盖拍摄交互、显影加速、兑换码使用、恢复购买与退订指引；如需人工协助请直接发邮件联系我们。',
      faq1_q: '如何打开灵动岛相机、切换胶片和变焦？',
      faq1_a_html: '轻点或向下轻拉屏幕顶部的灵动岛（或标识区域）即可展开相机。拨动取景器下方的金属齿轮切换 23 款胶片，在取景框上左右滑动切换 mini / SQUARE / WIDE 幅面，上下滑动即可平滑变焦。',
      faq2_q: '如何使用 App Store 兑换码？',
      faq2_a_html: '在 App 内点击左上角「设置」齿轮图标，在会员卡片底部点击<strong>兑换码</strong>，或在 island cam+ 订阅页底部点击<strong>兑换码</strong>，即可直接呼出 Apple 官方兑换窗口。',
      faq3_q: '换机后如何恢复购买，或使用家庭共享？',
      faq3_a_html: '前往 App 内「设置」或订阅页底部点击<strong>恢复购买</strong>即可同步权益，不会重复扣费。请确保已登录购买时的同一 Apple ID 或家庭共享组账号。',
      faq4_q: '如何取消订阅或申请退款？',
      faq4_a_html: '<p>所有订阅扣款与退款均由 Apple 直接管理，卸载 App 不会取消订阅：</p><ol><li>取消订阅：打开 iPhone <strong>设置 &gt; 顶部您的姓名 &gt; 订阅 &gt; island cam &gt; 取消订阅</strong>（<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple 官方指引</a>）。</li><li>申请退款：打开 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> 选择对应订单点击「请求退款」（<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Apple 退款说明</a>）。</li></ol>',
      faq5_q: '我的照片存在哪里？会上传到云端吗？',
      faq5_a_html: '所有照片、涂鸦、贴纸和拼图 100% 仅保存在您的 iPhone 本地，不设账号也不上传云端。卸载应用前请先将珍贵照片导出到系统「照片」。详见 <a href="privacy.html">隐私协议</a>。',
      sup_contact_kicker: '邮件人工支持',
      sup_contact_desc: '遇到异常、想许愿新胶片或需要订单协助？欢迎随时发送邮件联系我们。',
      sup_email_btn: '发送邮件',
      sup_copy_btn: '复制邮箱',
      sup_copied: '已复制 ✓',
    },

    'zh-Hant': {
      brand: '小島相機',
      nav_overview: '產品介紹',
      nav_features: '功能亮點',
      nav_privacy: '隱私政策',
      nav_support: '技術支援',
      nav_home: '首頁',
      nav_privacy_full: '隱私政策',
      footer_note: '© 2026 island cam · 小島相機',

      idx_title: '小島相機 — 動態島拍立得底片相機',
      idx_eyebrow: '動態島 · 實體感拍立得底片相機',
      idx_h1_html: '把動態島變成<br /><span class="serif-amber">一台會吐片的拍立得</span>',
      idx_lead: '按下快門，相紙從動態島槽口滑出。搖一搖，畫面慢慢顯影。自由手寫塗鴉、貼上 3D 貼紙、更換相框，在暗房桌面上拼出專屬故事。',
      idx_cta_store: '前往 App Store 搜尋下載',
      idx_cta_privacy: '查看隱私政策',
      idx_gallery_eyebrow: '拉絲銀預設質感 · 免會員暢拍',
      idx_gallery_title_html: '不堆疊繁瑣參數，<br />只留住拍立得最動人的瞬間。',
      idx_gallery_desc: '左右滑動預覽拉絲銀介面：動態島取景、搖晃顯影、23 款經典底片與桌面拼圖。',
      idx_f1_kicker: '01 · 拍攝儀式感',
      idx_f1_title: '動態島展開即取景，按下快門即吐片',
      idx_f1_b1: '輕點或下拉動態島展開即時取景框，拍完由槽口滑出相紙。',
      idx_f1_b2: '撥動金屬齒輪切換 23 款經典底片色彩，全程於本機即時運算。',
      idx_f1_b3: '支援實況照片與相簿匯入，完整重現 mini / SQUARE / WIDE 三種幅面。',
      idx_f2_kicker: '02 · 拍完之後',
      idx_f2_title: '搖一搖慢慢顯影，手帳與拼圖隨心創作',
      idx_f2_b1: '搖晃手機加速顯影霧感消散，鎖定畫面即時動態同步顯示進度。',
      idx_f2_b2: '使用麥克筆手寫簽名，搭配 20 款紙感相框、48 枚 3D 貼紙與 EXIF 銘牌。',
      idx_f2_b3: '在暗房桌面上整理相簿，一鍵匯出 9:16 限動拼圖分享。',
      idx_f3_kicker: '03 · 機身外觀與圖示',
      idx_f3_title: '拉絲銀預設免費，12 款材質隨心換',
      idx_f3_b1: '預設免費提供拉絲銀、經典朱紅與奶油白，另有皮革與拉絲鈦金共 12 款機身。',
      idx_f3_b2: '切換機身時自動同步主畫面 App 圖示與小工具配色。',
      idx_f4_kicker: '04 · 100% 本機隱私',
      idx_f4_title: '免帳號、不上傳，照片完全屬於你',
      idx_f4_b1: '不需建立帳號、無開發者伺服器、無廣告追蹤，也不會在背景掃描相簿。',
      idx_f4_b2: '定位記錄預設關閉，僅於您手動開啟並匯出照片時寫入位置資訊。',
      idx_pro_eyebrow: '免費開拍 · ISLAND CAM+',
      idx_pro_title: '基礎拍攝永久免費，隨時升級 island cam+',
      idx_pro_p1: '基礎拍立得拍攝、顯影體驗與拉絲銀機身均可直接使用。更多底片、相框、3D 貼紙、收藏機身、實況照片與進階拼圖由 island cam+ 解鎖。',
      idx_pro_p2: '透過 App Store 提供週、月、季、年訂閱（年訂含 3 天免費試用），並支援 Apple 家人共享。',
      idx_pro_btn1: '常見問題與支援',
      idx_pro_btn2: '閱讀完整隱私政策',

      prv_title: '隱私政策 — 小島相機',
      prv_eyebrow: '法律聲明 · 本機隱私保護',
      prv_h1: '隱私政策',
      prv_meta: 'island cam（小島相機） · 生效日期：2026 年 12 月 8 日',
      prv_toc_title: '目錄導覽',
      toc_photos: '照片與拼圖',
      toc_camera: '相機權限',
      toc_library: '系統相簿',
      toc_location: '位置資訊',
      toc_subs: '訂閱與退款',
      toc_widgets: '小工具與鎖定畫面',
      toc_notdo: '我們絕不收集',
      toc_children: '兒童隱私與更新',
      toc_contact: '聯絡我們',
      prv_body_html: `
        <div class="callout-box"><p><strong>核心承諾：</strong>island cam（小島相機）是一款 100% 本機運行的拍立得相機，免帳號、不販售個資、無廣告追蹤，也不會上傳照片至開發者伺服器。</p></div>
        <h2 id="photos">照片、塗鴉與拼圖</h2>
        <p>您拍攝與匯入的照片、塗鴉、貼紙、相框、相簿與拼圖僅保存在您的 iPhone 本機（含同裝置小工具共享空間），僅於您主動匯出或分享時離開本應用。</p>
        <h2 id="camera">相機與系統相簿</h2>
        <p>相機僅用於拍攝照片與實況照片；系統相簿僅在您授權並主動挑選圖片或匯出成片時存取，絕不背景掃描。</p>
        <h2 id="location">位置資訊</h2>
        <p>定位預設關閉，僅當您於設定中手動開啟並匯出照片時才寫入位置以供系統地圖顯示，絕不追蹤或上傳。</p>
        <h2 id="subscriptions">訂閱、取消與退款（island cam+）</h2>
        <p><strong>island cam+</strong> 透過 Apple App Store 結算（週、月、季、年，年訂含 3 天免費試用，支援家人共享）。取消訂閱請至 iPhone <strong>設定 &gt; 您的姓名 &gt; 訂閱項目 &gt; island cam</strong>。退款由 Apple 審核，請至 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> 申請（<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">取消指引</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">退款說明</a>）。已購會員請於設定點擊<strong>回復購買</strong>。</p>
        <h2 id="widgets">小工具與鎖定畫面</h2>
        <p>小工具與即時動態僅讀取本機已儲存資訊，不進行任何雲端上傳。</p>
        <h2 id="not-do">我們絕不做的事</h2>
        <ul><li>不要求註冊帳號</li><li>不販售個資</li><li>不使用廣告識別碼或第三方分析</li><li>不上傳您的相簿</li></ul>
        <h2 id="children">兒童隱私與更新</h2>
        <p>本應用並非面向 13 歲以下兒童。政策如有變更將更新於此頁。</p>
        <h2 id="contact">聯絡我們</h2>
        <p>如有任何疑問，請來信 <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>。</p>`,

      sup_title: '技術支援 — 小島相機',
      sup_eyebrow: '官方技術支援與幫助中心',
      sup_h1: '需要協助嗎？',
      sup_lead: '快速查詢拍攝手勢、兌換碼、回復購買與退訂方式，或隨時透過電子郵件聯絡我們。',
      faq1_q: '如何展開動態島相機、切換底片與變焦？',
      faq1_a_html: '輕點或下拉螢幕頂部動態島即可展開取景器。撥動下方金屬齒輪切換 23 款底片，左右滑動切換 mini / SQUARE / WIDE 幅面，上下滑動平滑變焦。',
      faq2_q: '如何使用 App Store 兌換碼？',
      faq2_a_html: '進入 App 內「設定」或 island cam+ 訂閱頁底部，點擊<strong>兌換代碼（Redeem Code）</strong>即可開啟 Apple 原生兌換介面。',
      faq3_q: '如何回復購買或使用家人共享？',
      faq3_a_html: '請在「設定」中點擊<strong>回復購買</strong>，確認使用原購買帳號或同一 Apple 家人共享群組 Apple ID，不會重複收費。',
      faq4_q: '如何取消訂閱或申請退款？',
      faq4_a_html: '<p>訂閱與退款均由 Apple 管理，刪除 App 不會取消訂閱：</p><ol><li>取消：前往 iPhone <strong>設定 &gt; 您的姓名 &gt; 訂閱項目 &gt; island cam</strong>（<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple 指引</a>）。</li><li>退款：登入 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> 提交申請（<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">退款說明</a>）。</li></ol>',
      faq5_q: '照片儲存在哪裡？會上傳到雲端嗎？',
      faq5_a_html: '所有照片、塗鴉與拼圖 100% 保存在本機 iPhone，無帳號也不上傳雲端。刪除 App 前請先匯出珍貴相片至系統相簿。詳見 <a href="privacy.html">隱私政策</a>。',
      sup_contact_kicker: '電子郵件支援',
      sup_contact_desc: '發現問題、有新底片建議或帳單疑問？歡迎隨時來信。',
      sup_email_btn: '寄送郵件',
      sup_copy_btn: '複製信箱',
      sup_copied: '已複製 ✓',
    },

    ja: {
      brand: 'island cam',
      nav_overview: '概要',
      nav_features: '機能',
      nav_privacy: 'プライバシー',
      nav_support: 'サポート',
      nav_home: 'ホーム',
      nav_privacy_full: 'プライバシーポリシー',
      footer_note: '© 2026 island cam. Crafted for iPhone.',

      idx_title: 'island cam — Dynamic Island チェキ風インスタントカメラ',
      idx_eyebrow: 'DYNAMIC ISLAND · インスタントフィルムカメラ',
      idx_h1_html: 'Dynamic Islandが、<br /><span class="serif-amber">本物のチェキに。</span>',
      idx_lead: 'シャッターを切ると、Dynamic Islandからプリントが滑り出る。iPhoneを振って現像し、手書きペンや3Dステッカー、フレームで彩ってデスクに並べよう。',
      idx_cta_store: 'App Storeでダウンロード',
      idx_cta_privacy: 'オンデバイス・プライバシー',
      idx_gallery_eyebrow: 'ブラッシュドシルバー標準搭載 · 無料撮影OK',
      idx_gallery_title_html: 'シャッターと現像の余韻を、そのまま手の中に。',
      idx_gallery_desc: '横にスワイプして、ブラッシュドシルバーの質感と23種のフィルム体験をチェック。',
      idx_f1_kicker: '01 · 撮影体験',
      idx_f1_title: '引き出して、回して、撮る。',
      idx_f1_b1: 'Dynamic Islandをタップまたは下に引くとファインダーが開き、撮影後にプリントが排出されます。',
      idx_f1_b2: '心地よいクリック感の金属ダイヤルで23種のクラシックフィルムを瞬時に切り替え。',
      idx_f1_b3: 'Live Photos撮影や写真ライブラリからの読み込みに対応（mini / SQUARE / WIDE）。',
      idx_f2_kicker: '02 · 撮ったあとの楽しみ',
      idx_f2_title: '振って現像。デコってシェア。',
      idx_f2_b1: 'スマホを振ると現像の霧が晴れて色彩が浮かび上がり、ロック画面のライブアクティビティでも進捗を確認可能。',
      idx_f2_b2: '手書きマーカー、EXIFスタンプ、20種の紙フレーム、48種の3Dステッカーで自在にカスタマイズ。',
      idx_f2_b3: 'アナログデスクに写真を並べ、ワンタップで9:16ストーリー用コラージュを書き出し。',
      idx_f3_kicker: '03 · ボディ＆アイコン',
      idx_f3_title: '12種のボディ。アイコンも自動連動。',
      idx_f3_b1: 'ブラッシュドシルバー、アイランドレッド、クレイホワイトは無料で利用可能。レザーやチタンゴールドなど全12種。',
      idx_f3_b2: 'ボディを変えるとホーム画面のアイコンとウィジェットも同じカラーに自動同期。',
      idx_f4_kicker: '04 · 100% デバイス内完結',
      idx_f4_title: 'あなたの写真はiPhoneの外へ出ません。',
      idx_f4_b1: 'アカウント登録不要、開発者サーバーへのアップロードなし、広告トラッカー不使用。',
      idx_f4_b2: '位置情報はデフォルトOFF。設定で有効にした場合のみ書き出し写真に記録されます。',
      idx_pro_eyebrow: '基本無料 · ISLAND CAM+',
      idx_pro_title: '無料で撮影開始。island cam+ですべてを解放。',
      idx_pro_p1: '基本的な撮影・現像・手書き・ブラッシュドシルバー本体は無料で利用可能。追加フィルム、フレーム、3Dステッカー、コレクションボディ、Live Photos、WIDE、コラージュはisland cam+で解放されます。',
      idx_pro_p2: 'App Storeにて週間・月間・3ヶ月・年間プラン（年間は3日間無料トライアル付き）を提供。ファミリー共有対応。',
      idx_pro_btn1: 'ヘルプ・FAQ',
      idx_pro_btn2: 'プライバシーポリシーを読む',

      prv_title: 'プライバシーポリシー — island cam',
      prv_eyebrow: '法的情報 · オンデバイス保護',
      prv_h1: 'プライバシーポリシー',
      prv_meta: 'island cam · 発効日：2026年12月8日',
      prv_toc_title: '目次',
      toc_photos: '写真・コラージュ',
      toc_camera: 'カメラ',
      toc_library: '写真ライブラリ',
      toc_location: '位置情報',
      toc_subs: 'サブスクリプション・返金',
      toc_widgets: 'ウィジェット・ロック画面',
      toc_notdo: '行わないこと',
      toc_children: 'お子様・改定',
      toc_contact: 'お問い合わせ',
      prv_body_html: `
        <div class="callout-box"><p><strong>要点：</strong>island camは完全オンデバイス型のインスタントカメラです。アカウント不要、個人情報の販売なし、第三者アナリティクス不使用、写真のサーバー送信も一切行いません。</p></div>
        <h2 id="photos">写真・手書き・コラージュ</h2>
        <p>撮影した写真、読み込んだ画像、手書き、ステッカー、フレーム、コラージュはすべてお使いのiPhone内に保存され、開発者へ送信されません。写真アプリへの保存や共有シートを選んだ場合のみ外部へ渡されます。</p>
        <h2 id="camera">カメラと写真ライブラリ</h2>
        <p>カメラは写真・Live Photosの撮影と端末内フィルム処理に使用します。写真ライブラリは選択した画像の読み込みと書き出し時のみ使用し、バックグラウンドスキャンは行いません。</p>
        <h2 id="location">位置情報</h2>
        <p>位置情報はデフォルトでオフです。設定でオンにした場合のみ使用中に取得し、書き出し写真のマップ表示用に保存します。</p>
        <h2 id="subscriptions">サブスクリプション（island cam+）・解約・返金</h2>
        <p><strong>island cam+</strong>はApple経由の自動更新サブスクリプション（週・月・3ヶ月・年、年間プランは3日間無料トライアル、ファミリー共有対応）です。アプリ削除では解約されません。iPhoneの<strong>設定 &gt; Apple ID &gt; サブスクリプション &gt; island cam</strong>から期間終了24時間前までに解約できます。</p>
        <p>返金はAppleが審査します。<a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>よりご申請ください（<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">解約方法</a>・<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">返金方法</a>）。購入の復元はアプリ内設定の<strong>購入を復元</strong>から行えます。</p>
        <h2 id="widgets">ウィジェットとロック画面</h2>
        <p>ウィジェットとライブアクティビティは端末内に保存済みのデータのみを参照します。</p>
        <h2 id="not-do">本アプリが行わないこと</h2>
        <ul><li>アカウント作成の要求</li><li>個人情報の販売</li><li>広告識別子や第三者トラッキングの利用</li><li>カメラロールのアップロード</li></ul>
        <h2 id="children">お子様のプライバシー・変更</h2>
        <p>13歳未満を対象としておらず、意図的に個人情報を収集しません。改定時は本ページに新しい発効日を掲載します。</p>
        <h2 id="contact">お問い合わせ</h2>
        <p>ご質問は <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a> までご連絡ください。</p>`,

      sup_title: 'サポート — island cam',
      sup_eyebrow: 'サポート＆ヘルプセンター',
      sup_h1: 'お困りですか？',
      sup_lead: '撮影方法、プロモーションコード、購入の復元、解約・返金についてご案内します。',
      faq1_q: 'カメラの開き方・フィルム切替・ズーム方法は？',
      faq1_a_html: '画面上部のDynamic Islandをタップまたは下に引くとカメラが開きます。下の金属ダイヤルで23種のフィルムを切替、ファインダーを左右ドラッグでmini/SQUARE/WIDE切替、上下ドラッグでズームできます。',
      faq2_q: 'オファーコード（コードを使う）の入力方法は？',
      faq2_a_html: 'アプリ左上の歯車（設定）またはisland cam+画面下部の<strong>コードを使う（Redeem Code）</strong>をタップすると、Apple公式のコード引き換え画面が開きます。',
      faq3_q: '購入の復元・ファミリー共有の方法は？',
      faq3_a_html: '設定または購読画面の<strong>購入を復元</strong>をタップしてください。購入時と同じApple IDまたは同一ファミリー共有グループであれば追加課金なしで復元されます。',
      faq4_q: '解約や返金はどうすればよいですか？',
      faq4_a_html: '<p>決済・解約・返金はすべてAppleが管理しています。</p><ol><li>解約：iPhoneの<strong>設定 &gt; Apple ID &gt; サブスクリプション &gt; island cam</strong>（<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple公式手順</a>）。</li><li>返金：<a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>から申請（<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">返金手順</a>）。</li></ol>',
      faq5_q: '写真はどこに保存されますか？',
      faq5_a_html: 'すべての写真・落書き・コラージュは100%お使いのiPhone内に保存されます。アプリ削除前に大切な写真は「写真」アプリへ書き出してください。詳細は<a href="privacy.html">プライバシーポリシー</a>へ。',
      sup_contact_kicker: 'メールサポート',
      sup_contact_desc: '不具合報告やご要望はお気軽にメールでお問い合わせください。',
      sup_email_btn: 'メールを送る',
      sup_copy_btn: 'アドレスをコピー',
      sup_copied: 'コピーしました ✓',
    },

    ko: {
      brand: 'island cam',
      nav_overview: '소개',
      nav_features: '기능',
      nav_privacy: '개인정보',
      nav_support: '지원',
      nav_home: '홈',
      nav_privacy_full: '개인정보 처리방침',
      footer_note: '© 2026 island cam. Crafted for iPhone.',

      idx_title: 'island cam — 다이내믹 아일랜드 즉석 폴라로이드 카메라',
      idx_eyebrow: 'DYNAMIC ISLAND · 즉석 필름 카메라',
      idx_h1_html: '다이내믹 아일랜드가<br /><span class="serif-amber">폴라로이드 카메라로.</span>',
      idx_lead: '셔터를 누르면 아일랜드에서 사진이 인화되어 나옵니다. 아이폰을 흔들어 현상하고, 마커와 3D 스티커, 프레임으로 꾸며 데스크 콜라주를 완성하세요.',
      idx_cta_store: 'App Store에서 다운로드',
      idx_cta_privacy: '온디바이스 개인정보 보호',
      idx_gallery_eyebrow: '브러시드 실버 기본 무료 제공',
      idx_gallery_title_html: '복잡한 설정 대신, 셔터와 기다림의 설렘만 남겼습니다.',
      idx_gallery_desc: '좌우로 스와이프해 브러시드 실버 바디와 23종 필름 경험을 확인하세요.',
      idx_f1_kicker: '01 · 촬영 경험',
      idx_f1_title: '당겨서 열고, 돌리고, 찍으세요.',
      idx_f1_b1: '다이내믹 아일랜드를 탭하거나 아래로 당기면 라이브 뷰파인더가 열리고 촬영 후 사진이 출력됩니다.',
      idx_f1_b2: '햅틱 메탈 다이얼을 돌려 23가지 클래식 필름을 기기 내에서 즉시 적용합니다.',
      idx_f1_b3: '라이브 포토 촬영과 사진 보관함 불러오기(mini / SQUARE / WIDE)를 지원합니다.',
      idx_f2_kicker: '02 · 촬영 후 꾸미기',
      idx_f2_title: '흔들어 현상하고, 나만의 다꾸 완성.',
      idx_f2_b1: '휴대폰을 흔들면 현상 안개가 걷히며 잠금 화면 실시간 현황에서도 진행률을 확인할 수 있습니다.',
      idx_f2_b2: '손글씨 마커, EXIF 스탬프, 20종 종이 프레임, 48종 입체 3D 스티커로 꾸며보세요.',
      idx_f2_b3: '아날로그 데스크에 사진을 정리하고 원탭으로 9:16 스토리 콜라주를 내보내세요.',
      idx_f3_kicker: '03 · 바디 스킨 & 아이콘',
      idx_f3_title: '12종 바디 스킨, 아이콘 자동 동기화.',
      idx_f3_b1: '브러시드 실버, 아일랜드 레드, 클레이 화이트 기본 무료 제공. 가죽과 티타늄 골드 등 총 12종.',
      idx_f3_b2: '카메라 바디를 바꾸면 홈 화면 앱 아이콘과 위젯 색상도 자동으로 맞춰집니다.',
      idx_f4_kicker: '04 · 100% 온디바이스 프라이버시',
      idx_f4_title: '모든 사진은 오직 내 iPhone에만.',
      idx_f4_b1: '계정 가입 불필요, 개발자 서버 업로드 없음, 광고 추적 및 백그라운드 앨범 스캔 없음.',
      idx_f4_b2: '위치 기록은 기본 꺼짐이며, 설정에서 직접 켠 경우에만 내보낸 사진에 저장됩니다.',
      idx_pro_eyebrow: '무료 촬영 · ISLAND CAM+',
      idx_pro_title: '무료로 시작하고 island cam+로 모두 잠금 해제.',
      idx_pro_p1: '기본 촬영, 현상, 마커, 브러시드 실버 바디는 무료입니다. 추가 필름, 프레임, 3D 스티커, 바디 스킨, 라이브 포토, WIDE, 콜라주는 island cam+로 이용할 수 있습니다.',
      idx_pro_p2: 'App Store 주간/월간/분기/연간 플랜 제공(연간 3일 무료 체험 포함), Apple 가족 공유 지원.',
      idx_pro_btn1: '도움말 & FAQ',
      idx_pro_btn2: '개인정보 처리방침 보기',

      prv_title: '개인정보 처리방침 — island cam',
      prv_eyebrow: '법적 고지 · 온디바이스 보호',
      prv_h1: '개인정보 처리방침',
      prv_meta: 'island cam · 시행일: 2026년 12월 8일',
      prv_toc_title: '목차',
      toc_photos: '사진 및 콜라주',
      toc_camera: '카메라',
      toc_library: '사진 보관함',
      toc_location: '위치 정보',
      toc_subs: '구독 및 환불',
      toc_widgets: '위젯 및 잠금 화면',
      toc_notdo: '하지 않는 일',
      toc_children: '아동 및 변경사항',
      toc_contact: '문의',
      prv_body_html: `
        <div class="callout-box"><p><strong>핵심 요약:</strong> island cam은 완전 온디바이스 즉석 카메라입니다. 계정이 없으며, 개인정보를 판매하거나 제3자 분석 도구를 사용하지 않고, 사진을 개발자 서버로 업로드하지 않습니다.</p></div>
        <h2 id="photos">사진, 손글씨 및 콜라주</h2>
        <p>촬영하거나 불러온 사진, 손글씨, 스티커, 프레임, 콜라주는 모두 사용자의 iPhone 내부(위젯 공유 저장소 포함)에만 저장되며 개발자에게 전송되지 않습니다.</p>
        <h2 id="camera">카메라 및 사진 보관함</h2>
        <p>카메라는 사진 및 라이브 포토 촬영과 기기 내 필름 처리에 사용됩니다. 사진 보관함은 사용자가 직접 선택한 사진 불러오기 및 내보내기 시에만 접근합니다.</p>
        <h2 id="location">위치 정보</h2>
        <p>위치 기록은 기본 비활성화 상태이며, 설정에서 켠 경우에만 사용 중 위치를 읽어 내보낸 사진에 기록합니다.</p>
        <h2 id="subscriptions">구독(island cam+), 해지 및 환불</h2>
        <p><strong>island cam+</strong>는 Apple App Store를 통해 결제되는 자동 갱신 구독(주/월/분기/연간, 연간 3일 무료 체험, 가족 공유 지원)입니다. 앱 삭제만으로는 구독이 해지되지 않으며, iPhone <strong>설정 &gt; Apple ID &gt; 구독 &gt; island cam</strong>에서 만료 24시간 전까지 해지할 수 있습니다.</p>
        <p>환불은 Apple이 직접 처리합니다: <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">구독 취소 안내</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">환불 요청 안내</a>). 기존 구독 복원은 앱 설정의 <strong>구매 복원</strong>을 이용하세요.</p>
        <h2 id="widgets">위젯 및 잠금 화면</h2>
        <p>위젯과 실시간 현황은 기기에 저장된 정보만 읽으며 외부로 전송하지 않습니다.</p>
        <h2 id="not-do">하지 않는 일</h2>
        <ul><li>회원가입 요구 없음</li><li>개인정보 판매 없음</li><li>광고 식별자 및 제3자 애널리틱스 없음</li><li>사진 보관함 업로드 없음</li></ul>
        <h2 id="children">아동 보호 및 정책 변경</h2>
        <p>만 13세 미만 아동을 대상으로 하지 않습니다. 정책 변경 시 새 시행일과 함께 본 페이지에 공지합니다.</p>
        <h2 id="contact">문의</h2>
        <p>문의 사항은 <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>으로 보내주세요.</p>`,

      sup_title: '지원 — island cam',
      sup_eyebrow: '고객 지원 & FAQ',
      sup_h1: '무엇을 도와드릴까요?',
      sup_lead: '촬영 제스처, 프로모션 코드, 구매 복원 및 구독 관리 안내입니다.',
      faq1_q: '카메라 열기, 필름 변경, 줌은 어떻게 하나요?',
      faq1_a_html: '상단 다이내믹 아일랜드를 탭하거나 아래로 당기면 카메라가 열립니다. 아래 메탈 다이얼로 23종 필름을 고르고, 뷰파인더를 좌우로 드래그해 비율을, 상하로 드래그해 줌을 조절하세요.',
      faq2_q: 'App Store 프로모션(오퍼) 코드는 어디서 입력하나요?',
      faq2_a_html: '앱 내 <strong>설정</strong> 또는 island cam+ 화면 하단의 <strong>코드 교환(Redeem Code)</strong>을 누르면 Apple 기본 코드 입력 창이 열립니다.',
      faq3_q: '구매 복원 및 가족 공유는 어떻게 사용하나요?',
      faq3_a_html: '<strong>설정 &gt; 구매 복원</strong>을 탭하세요. 구매한 Apple ID 또는 같은 가족 공유 그룹 계정이면 추가 결제 없이 동기화됩니다.',
      faq4_q: '구독 해지 또는 환불은 어떻게 하나요?',
      faq4_a_html: '<p>결제와 환불은 Apple에서 직접 처리합니다.</p><ol><li>해지: iPhone <strong>설정 &gt; Apple ID &gt; 구독 &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple 안내</a>).</li><li>환불: <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>에서 요청 (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">환불 안내</a>).</li></ol>',
      faq5_q: '사진은 어디에 저장되나요?',
      faq5_a_html: '모든 사진과 꾸미기 기록은 100% iPhone 로컬에만 저장됩니다. 앱을 삭제하기 전 소중한 사진은 Apple 사진 앱으로 내보내세요. 자세한 내용은 <a href="privacy.html">개인정보 처리방침</a>을 참고하세요.',
      sup_contact_kicker: '이메일 지원',
      sup_contact_desc: '버그 제보나 기능 제안, 결제 문의가 있으시면 언제든 메일을 보내주세요.',
      sup_email_btn: '이메일 보내기',
      sup_copy_btn: '주소 복사',
      sup_copied: '복사됨 ✓',
    },

    es: {
      brand: 'island cam',
      nav_overview: 'Inicio',
      nav_features: 'Funciones',
      nav_privacy: 'Privacidad',
      nav_support: 'Soporte',
      nav_home: 'Inicio',
      nav_privacy_full: 'Política de privacidad',
      footer_note: '© 2026 island cam. Diseñada para iPhone.',

      idx_title: 'island cam — Cámara Instantánea en la Dynamic Island',
      idx_eyebrow: 'DYNAMIC ISLAND · CÁMARA INSTANTÁNEA',
      idx_h1_html: 'Tu Dynamic Island,<br /><span class="serif-amber">Ahora es Polaroid.</span>',
      idx_lead: 'Dispara y una foto instantánea sale de la isla. Agita el iPhone para revelarla, escribe con rotulador, añade stickers 3D y crea collages en tu mesa analógica.',
      idx_cta_store: 'Disponible en el App Store',
      idx_cta_privacy: 'Privacidad en el dispositivo',
      idx_gallery_eyebrow: 'EDICIÓN PLATA CEPILLADA · GRATIS',
      idx_gallery_title_html: 'El obturador, la copia y la espera — nada más.',
      idx_gallery_desc: 'Desliza para explorar el acabado Plata Cepillada y las 23 películas clásicas.',
      idx_f1_kicker: '01 · DISPARO',
      idx_f1_title: 'Desliza, gira y captura.',
      idx_f1_b1: 'La Dynamic Island se expande en un visor en vivo y expulsa una copia instantánea al disparar.',
      idx_f1_b2: 'Gira el dial metálico háptico entre 23 películas clásicas procesadas en tu iPhone.',
      idx_f1_b3: 'Captura Live Photos o importa fotos de tu fototeca en formatos mini, SQUARE y WIDE.',
      idx_f2_kicker: '02 · DESPUÉS DEL DISPARO',
      idx_f2_title: 'Agita para revelar. Hazla tuya.',
      idx_f2_b1: 'Observa cómo se aclara la emulsión al agitar y sigue el progreso desde la Pantalla de bloqueo.',
      idx_f2_b2: 'Escribe con rotulador, añade sellos EXIF, 20 marcos de papel y 48 stickers 3D.',
      idx_f2_b3: 'Organiza tus copias en tu mesa fotográfica y exporta collages 9:16 en un toque.',
      idx_f3_kicker: '03 · LA CÁMARA',
      idx_f3_title: '12 diseños y iconos sincronizados.',
      idx_f3_b1: 'Incluye gratis Plata Cepillada, Rojo Island y Blanco Arcilla, además de cuero y titanio.',
      idx_f3_b2: 'El icono de la app y los widgets se adaptan automáticamente al cuerpo elegido.',
      idx_f4_kicker: '04 · 100% PRIVACIDAD LOCAL',
      idx_f4_title: 'Tus fotos nunca salen de tu iPhone.',
      idx_f4_b1: 'Sin cuenta, sin servidores del desarrollador, sin rastreadores ni análisis de terceros.',
      idx_f4_b2: 'La ubicación está desactivada por defecto y solo se guarda al exportar si tú la activas.',
      idx_pro_eyebrow: 'DISPARO GRATUITO · ISLAND CAM+',
      idx_pro_title: 'Empieza gratis. Desbloquea todo con island cam+.',
      idx_pro_p1: 'Dispara, revela y decora sin suscripción. Más películas, marcos, stickers 3D, diseños de cámara, Live Photos, WIDE y collages se desbloquean con island cam+.',
      idx_pro_p2: 'Planes semanal, mensual, trimestral o anual (con prueba gratis de 3 días) vía App Store. Compatible con En familia.',
      idx_pro_btn1: 'Ayuda y FAQ',
      idx_pro_btn2: 'Leer Política de privacidad',

      prv_title: 'Política de privacidad — island cam',
      prv_eyebrow: 'LEGAL · PRIVACIDAD LOCAL',
      prv_h1: 'Política de privacidad',
      prv_meta: 'island cam · Fecha de vigencia: 8 de diciembre de 2026',
      prv_toc_title: 'En esta página',
      toc_photos: 'Fotos y collages',
      toc_camera: 'Cámara',
      toc_library: 'Fototeca',
      toc_location: 'Ubicación',
      toc_subs: 'Suscripciones y reembolsos',
      toc_widgets: 'Widgets y pantalla',
      toc_notdo: 'Lo que no hacemos',
      toc_children: 'Menores y cambios',
      toc_contact: 'Contacto',
      prv_body_html: `
        <div class="callout-box"><p><strong>Resumen:</strong> island cam funciona 100% en tu dispositivo. Sin cuenta, sin venta de datos, sin analíticas de terceros y sin subir tus fotos a ningún servidor.</p></div>
        <h2 id="photos">Fotos, dibujos y collages</h2>
        <p>Todas tus fotos, importaciones, trazos, stickers, marcos y collages se guardan únicamente en tu iPhone (incluido el almacenamiento compartido con los widgets del dispositivo). Solo salen cuando decides exportar o compartir.</p>
        <h2 id="camera">Cámara y Fototeca</h2>
        <p>La cámara captura fotos y Live Photos procesadas en el dispositivo. La fototeca solo se accede cuando eliges una imagen o exportas una copia; nunca se escanea en segundo plano.</p>
        <h2 id="location">Ubicación</h2>
        <p>Desactivada por defecto. Si la activas en Ajustes, se usa solo mientras usas la app para incrustarla en las fotos exportadas.</p>
        <h2 id="subscriptions">Suscripciones (island cam+), cancelación y reembolsos</h2>
        <p><strong>island cam+</strong> es una suscripción autorrenovable gestionada por Apple (semanal, mensual, trimestral o anual con 3 días de prueba gratis; compatible con En familia). Eliminar la app no cancela la suscripción: cancela en <strong>Ajustes &gt; tu nombre &gt; Suscripciones &gt; island cam</strong> al menos 24 horas antes de la renovación.</p>
        <p>Los reembolsos son decididos por Apple en <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Cancelar</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Reembolso</a>). Usa <strong>Restaurar compras</strong> en Ajustes para sincronizar tu suscripción.</p>
        <h2 id="widgets">Widgets y Pantalla de bloqueo</h2>
        <p>Leen únicamente información ya guardada en tu iPhone.</p>
        <h2 id="not-do">Lo que la app no hace</h2>
        <ul><li>No pide crear cuenta</li><li>No vende tu información</li><li>No usa rastreadores ni analíticas de terceros</li><li>No sube tu carrete</li></ul>
        <h2 id="children">Menores y cambios</h2>
        <p>No está dirigida a menores de 13 años. Cualquier actualización se publicará aquí con nueva fecha de vigencia.</p>
        <h2 id="contact">Contacto</h2>
        <p>Escríbenos a <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      sup_title: 'Soporte — island cam',
      sup_eyebrow: 'CENTRO DE AYUDA',
      sup_h1: '¿Cómo podemos ayudarte?',
      sup_lead: 'Respuestas rápidas sobre captura, códigos promocionales, suscripciones y privacidad.',
      faq1_q: '¿Cómo abro la cámara, cambio de película o hago zoom?',
      faq1_a_html: 'Toca o desliza hacia abajo desde la Dynamic Island. Gira la rueda metálica para alternar entre 23 películas, desliza horizontalmente para mini/SQUARE/WIDE y verticalmente para hacer zoom.',
      faq2_q: '¿Cómo canjeo un código de oferta del App Store?',
      faq2_a_html: 'Abre <strong>Ajustes</strong> dentro de island cam o la pantalla de island cam+ y toca <strong>Canjear código (Redeem Code)</strong> para abrir el panel oficial de Apple.',
      faq3_q: '¿Cómo restauro mis compras o uso En familia?',
      faq3_a_html: 'Toca <strong>Restaurar compras</strong> en Ajustes usando el mismo Apple ID que compró la suscripción o un miembro del mismo grupo familiar. No genera ningún cargo nuevo.',
      faq4_q: '¿Cómo cancelo mi suscripción o solicito un reembolso?',
      faq4_a_html: '<p>Apple gestiona directamente los pagos y reembolsos.</p><ol><li>Cancelar: <strong>Ajustes &gt; tu nombre &gt; Suscripciones &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Guía de Apple</a>).</li><li>Reembolso: solicita en <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Pasos de Apple</a>).</li></ol>',
      faq5_q: '¿Dónde se guardan mis fotos?',
      faq5_a_html: '100% en tu iPhone, sin nube ni cuenta. Exporta tus copias favoritas a Fotos antes de desinstalar la app. Consulta la <a href="privacy.html">Política de privacidad</a>.',
      sup_contact_kicker: 'SOPORTE POR CORREO',
      sup_contact_desc: '¿Encontraste un error o tienes una sugerencia? Escríbenos cuando quieras.',
      sup_email_btn: 'Enviar correo',
      sup_copy_btn: 'Copiar correo',
      sup_copied: 'Copiado ✓',
    },

    fr: {
      brand: 'island cam',
      nav_overview: 'Aperçu',
      nav_features: 'Fonctions',
      nav_privacy: 'Confidentialité',
      nav_support: 'Assistance',
      nav_home: 'Accueil',
      nav_privacy_full: 'Confidentialité',
      footer_note: '© 2026 island cam. Conçu pour iPhone.',

      idx_title: 'island cam — Appareil Instantané dans la Dynamic Island',
      idx_eyebrow: 'DYNAMIC ISLAND · APPAREIL INSTANTANÉ',
      idx_h1_html: 'La Dynamic Island,<br /><span class="serif-amber">En Polaroid.</span>',
      idx_lead: 'Prenez une photo et le tirage sort de l’îlot. Secouez votre iPhone pour révéler l’image, écrivez au feutre, ajoutez des stickers 3D et composez votre bureau photo.',
      idx_cta_store: 'Disponible sur l’App Store',
      idx_cta_privacy: 'Confidentialité locale',
      idx_gallery_eyebrow: 'ÉDITION ARGENT BROSSÉ · GRATUIT',
      idx_gallery_title_html: 'Le déclic, le tirage et l’attente — rien de superflu.',
      idx_gallery_desc: 'Glissez pour découvrir la finition Argent Brossé et nos 23 pellicules classiques.',
      idx_f1_kicker: '01 · PRISE DE VUE',
      idx_f1_title: 'Tirez, tournez, déclenchez.',
      idx_f1_b1: 'La Dynamic Island s’ouvre en viseur temps réel et éjecte un tirage instantané.',
      idx_f1_b2: 'Faites tourner la molette haptique parmi 23 pellicules traitées sur votre iPhone.',
      idx_f1_b3: 'Prenez des Live Photos ou importez vos clichés aux formats mini, SQUARE et WIDE.',
      idx_f2_kicker: '02 · APRÈS LA PHOTO',
      idx_f2_title: 'Secouez pour révéler. Personnalisez.',
      idx_f2_b1: 'Le voile chimique s’estompe en secouant, avec suivi sur l’écran verrouillé.',
      idx_f2_b2: 'Feutre manuscrit, tampons EXIF, 20 cadres papier et 48 stickers 3D.',
      idx_f2_b3: 'Disposez vos tirages sur votre bureau et exportez un collage 9:16 en un geste.',
      idx_f3_kicker: '03 · LE BOÎTIER',
      idx_f3_title: '12 boîtiers et icônes synchronisées.',
      idx_f3_b1: 'Argent Brossé, Rouge Island et Blanc Argile gratuits dès le départ, plus cuir et titane.',
      idx_f3_b2: 'L’icône d’app et les widgets suivent automatiquement votre boîtier.',
      idx_f4_kicker: '04 · 100% LOCAL',
      idx_f4_title: 'Vos photos restent sur votre iPhone.',
      idx_f4_b1: 'Aucun compte, aucun serveur développeur, aucun traceur publicitaire.',
      idx_f4_b2: 'La localisation est désactivée par défaut et uniquement exportée si vous l’activez.',
      idx_pro_eyebrow: 'GRATUIT · ISLAND CAM+',
      idx_pro_title: 'Photographiez gratuitement. Tout débloquer avec island cam+.',
      idx_pro_p1: 'La prise de vue, le développement et le boîtier Argent Brossé sont gratuits. island cam+ débloque toutes les pellicules, cadres, stickers 3D, boîtiers, Live Photos, WIDE et collages.',
      idx_pro_p2: 'Forfaits hebdomadaire, mensuel, trimestriel ou annuel (essai gratuit 3 jours) via l’App Store. Partage familial pris en charge.',
      idx_pro_btn1: 'Aide & FAQ',
      idx_pro_btn2: 'Politique de confidentialité',

      prv_title: 'Confidentialité — island cam',
      prv_eyebrow: 'LÉGAL · CONFIDENTIALITÉ LOCALE',
      prv_h1: 'Politique de confidentialité',
      prv_meta: 'island cam · Date d’entrée en vigueur : 8 décembre 2026',
      prv_toc_title: 'Sommaire',
      toc_photos: 'Photos et collages',
      toc_camera: 'Appareil photo',
      toc_library: 'Photothèque',
      toc_location: 'Localisation',
      toc_subs: 'Abonnements et remboursements',
      toc_widgets: 'Widgets et écran',
      toc_notdo: 'Ce que nous ne faisons pas',
      toc_children: 'Enfants et mises à jour',
      toc_contact: 'Contact',
      prv_body_html: `
        <div class="callout-box"><p><strong>En bref :</strong> island cam fonctionne entièrement sur votre iPhone. Sans compte, sans vente de données, sans traceurs tiers et sans envoi de vos photos vers nos serveurs.</p></div>
        <h2 id="photos">Photos, dessins et collages</h2>
        <p>Vos photos, imports, annotations, stickers, cadres et collages restent stockés localement sur votre iPhone (y compris le stockage partagé avec les widgets) et ne quittent l’appareil que lorsque vous exportez ou partagez.</p>
        <h2 id="camera">Appareil photo et Photothèque</h2>
        <p>L’appareil photo capture photos et Live Photos traitées localement. La photothèque n’est accédée que lorsque vous choisissez une image ou exportez un tirage.</p>
        <h2 id="location">Localisation</h2>
        <p>Désactivée par défaut. Si vous l’activez dans Réglages, elle sert uniquement à situer la photo exportée sur la carte Photos.</p>
        <h2 id="subscriptions">Abonnements (island cam+), résiliation et remboursements</h2>
        <p><strong>island cam+</strong> est un abonnement renouvelable géré par Apple (hebdomadaire, mensuel, trimestriel ou annuel avec 3 jours d’essai gratuit ; Partage familial inclus). Supprimer l’app ne résilie pas l’abonnement : annulez via <strong>Réglages &gt; votre nom &gt; Abonnements &gt; island cam</strong>.</p>
        <p>Les remboursements sont traités par Apple sur <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Résilier</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Remboursement</a>). Utilisez <strong>Restaurer les achats</strong> dans Réglages pour synchroniser votre accès.</p>
        <h2 id="widgets">Widgets et Écran verrouillé</h2>
        <p>Ils lisent uniquement les données déjà enregistrées sur votre iPhone.</p>
        <h2 id="not-do">Ce que l’app ne fait pas</h2>
        <ul><li>Aucun compte requis</li><li>Aucune vente de données</li><li>Aucun identifiant publicitaire ni outil d’analyse tiers</li><li>Aucun envoi de votre photothèque</li></ul>
        <h2 id="children">Enfants et modifications</h2>
        <p>Non destiné aux enfants de moins de 13 ans. Toute mise à jour sera publiée ici avec sa nouvelle date.</p>
        <h2 id="contact">Contact</h2>
        <p>Pour toute question : <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      sup_title: 'Assistance — island cam',
      sup_eyebrow: 'CENTRE D’AIDE',
      sup_h1: 'Comment pouvons-nous aider ?',
      sup_lead: 'Réponses rapides sur la prise de vue, les codes promotionnels, les abonnements et la confidentialité.',
      faq1_q: 'Comment ouvrir l’appareil, changer de pellicule ou zoomer ?',
      faq1_a_html: 'Touchez ou tirez la Dynamic Island vers le bas. Tournez la molette métallique pour choisir parmi 23 pellicules, glissez horizontalement pour mini/SQUARE/WIDE et verticalement pour zoomer.',
      faq2_q: 'Comment utiliser un code promotionnel App Store ?',
      faq2_a_html: 'Ouvrez <strong>Réglages</strong> ou l’écran island cam+ puis touchez <strong>Utiliser un code (Redeem Code)</strong> pour ouvrir la feuille officielle Apple.',
      faq3_q: 'Comment restaurer mes achats ou utiliser le Partage familial ?',
      faq3_a_html: 'Touchez <strong>Restaurer les achats</strong> dans Réglages avec le même identifiant Apple ou un compte du même groupe familial. Aucun frais supplémentaire.',
      faq4_q: 'Comment résilier ou demander un remboursement ?',
      faq4_a_html: '<p>Apple gère directement la facturation et les remboursements.</p><ol><li>Résilier : <strong>Réglages &gt; votre nom &gt; Abonnements &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Guide Apple</a>).</li><li>Remboursement : sur <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Aide Apple</a>).</li></ol>',
      faq5_q: 'Où sont stockées mes photos ?',
      faq5_a_html: '100% sur votre iPhone, sans serveur. Pensez à exporter vos tirages préférés dans Photos avant de supprimer l’app. Voir notre <a href="privacy.html">Politique de confidentialité</a>.',
      sup_contact_kicker: 'ASSISTANCE PAR E-MAIL',
      sup_contact_desc: 'Un bug, une suggestion de pellicule ou une question ? Écrivez-nous.',
      sup_email_btn: 'Envoyer un e-mail',
      sup_copy_btn: 'Copier l’adresse',
      sup_copied: 'Copié ✓',
    },

    de: {
      brand: 'island cam',
      nav_overview: 'Überblick',
      nav_features: 'Funktionen',
      nav_privacy: 'Datenschutz',
      nav_support: 'Support',
      nav_home: 'Startseite',
      nav_privacy_full: 'Datenschutz',
      footer_note: '© 2026 island cam. Entwickelt für iPhone.',

      idx_title: 'island cam — Dynamic Island Sofortbildkamera',
      idx_eyebrow: 'DYNAMIC ISLAND · SOFORTBILDKAMERA',
      idx_h1_html: 'Dynamic Island,<br /><span class="serif-amber">Jetzt als Polaroid.</span>',
      idx_lead: 'Auslösen, und ein Sofortbild gleitet aus der Island. Schütteln zum Entwickeln, mit Marker beschriften, 3D-Sticker hinzufügen und am Fototisch anordnen.',
      idx_cta_store: 'Im App Store erhältlich',
      idx_cta_privacy: 'Datenschutz auf dem Gerät',
      idx_gallery_eyebrow: 'GEBÜRSTETES SILBER · KOSTENLOS',
      idx_gallery_title_html: 'Der Auslöser, das Bild und das Warten — pur und echt.',
      idx_gallery_desc: 'Wische durch die gebürstete Silber-Edition und 23 klassische Filme.',
      idx_f1_kicker: '01 · FOTOGRAFIEREN',
      idx_f1_title: 'Herunterziehen, drehen, auslösen.',
      idx_f1_b1: 'Die Dynamic Island öffnet sich als Live-Sucher und wirft nach dem Auslösen ein Sofortbild aus.',
      idx_f1_b2: 'Drehe das haptische Metallrad durch 23 klassische Filme — komplett auf dem iPhone berechnet.',
      idx_f1_b3: 'Live Photos aufnehmen oder Fotos aus der Mediathek in mini, SQUARE und WIDE drucken.',
      idx_f2_kicker: '02 · NACH DER AUFNAHME',
      idx_f2_title: 'Schütteln zum Entwickeln. Gestalten.',
      idx_f2_b1: 'Schüttle dein iPhone, bis der Entwicklernebel verfliegt — auch per Live-Aktivität auf dem Sperrbildschirm.',
      idx_f2_b2: 'Handschriftliche Notizen, EXIF-Stempel, 20 Papierrahmen und 48 3D-Sticker.',
      idx_f2_b3: 'Sammle Abzüge auf deinem Fototisch und exportiere 9:16-Story-Collagen mit einem Tipp.',
      idx_f3_kicker: '03 · DIE KAMERA',
      idx_f3_title: '12 Gehäuse-Looks & passende Icons.',
      idx_f3_b1: 'Startet kostenlos mit Gebürstetem Silber, Island-Rot und Ton-Weiß — plus Leder & Titan.',
      idx_f3_b2: 'Home-Bildschirm-Icon und Widgets passen sich automatisch dem Gehäuse an.',
      idx_f4_kicker: '04 · 100% LOKALER DATENSCHUTZ',
      idx_f4_title: 'Deine Fotos bleiben auf deinem iPhone.',
      idx_f4_b1: 'Kein Konto, keine Entwickler-Server, kein Tracking und kein Hintergrund-Scan.',
      idx_f4_b2: 'Standortdaten sind standardmäßig aus und werden nur auf Wunsch beim Export gespeichert.',
      idx_pro_eyebrow: 'KOSTENLOS STARTEN · ISLAND CAM+',
      idx_pro_title: 'Kostenlos fotografieren. Alles freischalten mit island cam+.',
      idx_pro_p1: 'Fotografieren, Entwickeln und das silberne Gehäuse sind kostenlos. Weitere Filme, Rahmen, 3D-Sticker, Gehäuse, Live Photos, WIDE und Collagen werden mit island cam+ freigeschaltet.',
      idx_pro_p2: 'Wöchentlich, monatlich, vierteljährlich oder jährlich (inkl. 3 Tage gratis testen) über den App Store. Familienfreigabe unterstützt.',
      idx_pro_btn1: 'Hilfe & FAQ',
      idx_pro_btn2: 'Datenschutzerklärung lesen',

      prv_title: 'Datenschutz — island cam',
      prv_eyebrow: 'RECHTLICHES · DATENSCHUTZ',
      prv_h1: 'Datenschutzerklärung',
      prv_meta: 'island cam · Gültig ab: 8. Dezember 2026',
      prv_toc_title: 'Inhalt',
      toc_photos: 'Fotos & Collagen',
      toc_camera: 'Kamera',
      toc_library: 'Fotomediathek',
      toc_location: 'Standort',
      toc_subs: 'Abos & Erstattungen',
      toc_widgets: 'Widgets & Sperrbildschirm',
      toc_notdo: 'Was wir nicht tun',
      toc_children: 'Kinder & Änderungen',
      toc_contact: 'Kontakt',
      prv_body_html: `
        <div class="callout-box"><p><strong>Kurzfassung:</strong> island cam arbeitet vollständig lokal auf deinem iPhone. Kein Konto, kein Datenverkauf, keine Drittanbieter-Analyse und kein Foto-Upload.</p></div>
        <h2 id="photos">Fotos, Zeichnungen und Collagen</h2>
        <p>Alle Fotos, Importe, Zeichnungen, Sticker, Rahmen und Collagen werden ausschließlich auf deinem iPhone (inkl. gemeinsamem Widget-Speicher) gespeichert und verlassen das Gerät nur beim aktiven Exportieren oder Teilen.</p>
        <h2 id="camera">Kamera &amp; Fotomediathek</h2>
        <p>Die Kamera erstellt Fotos und Live Photos lokal. Die Fotomediathek wird nur für von dir ausgewählte Importe oder Exporte genutzt.</p>
        <h2 id="location">Standort</h2>
        <p>Standardmäßig deaktiviert. Nur wenn in den Einstellungen aktiviert, wird der Ort beim Export in das Foto geschrieben.</p>
        <h2 id="subscriptions">Abos (island cam+), Kündigung &amp; Erstattungen</h2>
        <p><strong>island cam+</strong> ist ein optionales Apple-Abo (wöchentlich, monatlich, quartalsweise oder jährlich inkl. 3 Tage Probezeit; Familienfreigabe inklusive). Das Löschen der App kündigt das Abo nicht: Kündige unter <strong>Einstellungen &gt; dein Name &gt; Abonnements &gt; island cam</strong>.</p>
        <p>Erstattungen entscheidet Apple unter <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Kündigen</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Erstattung</a>). Nutze <strong>Käufe wiederherstellen</strong> in den App-Einstellungen.</p>
        <h2 id="widgets">Widgets &amp; Sperrbildschirm</h2>
        <p>Lesen ausschließlich bereits lokal auf dem Gerät gespeicherte Daten.</p>
        <h2 id="not-do">Was die App nicht tut</h2>
        <ul><li>Kein Benutzerkonto</li><li>Kein Datenverkauf</li><li>Keine Werbe-IDs oder Drittanbieter-Analysen</li><li>Kein Upload deiner Fotomediathek</li></ul>
        <h2 id="children">Kinder &amp; Änderungen</h2>
        <p>Nicht für Kinder unter 13 Jahren bestimmt. Änderungen erscheinen mit neuem Datum auf dieser Seite.</p>
        <h2 id="contact">Kontakt</h2>
        <p>Fragen bitte an <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      sup_title: 'Support — island cam',
      sup_eyebrow: 'HILFE-CENTER',
      sup_h1: 'Wie können wir helfen?',
      sup_lead: 'Antworten zu Kamera-Gesten, Angebotscodes, Abos und Datenschutz.',
      faq1_q: 'Wie öffne ich die Kamera, wechsle Filme oder zoome?',
      faq1_a_html: 'Tippe auf die Dynamic Island oder ziehe sie herunter. Drehe das Metallrad für 23 Filme, wische horizontal für mini/SQUARE/WIDE und vertikal zum Zoomen.',
      faq2_q: 'Wie löse ich einen App-Store-Angebotscode ein?',
      faq2_a_html: 'Öffne <strong>Einstellungen</strong> oder den island cam+ Bildschirm und tippe auf <strong>Code einlösen (Redeem Code)</strong>.',
      faq3_q: 'Wie stelle ich Käufe wieder her oder nutze die Familienfreigabe?',
      faq3_a_html: 'Tippe in den Einstellungen auf <strong>Käufe wiederherstellen</strong> mit derselben Apple-ID oder einem Familienmitglied-Konto. Es entstehen keine neuen Kosten.',
      faq4_q: 'Wie kündige ich mein Abo oder fordere eine Erstattung an?',
      faq4_a_html: '<p>Abrechnung und Erstattungen laufen direkt über Apple.</p><ol><li>Kündigen: <strong>Einstellungen &gt; dein Name &gt; Abonnements &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Apple-Anleitung</a>).</li><li>Erstattung: <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Apple-Infos</a>).</li></ol>',
      faq5_q: 'Wo werden meine Fotos gespeichert?',
      faq5_a_html: '100% lokal auf deinem iPhone, ohne Cloud. Exportiere wichtige Bilder vor dem Löschen der App in Apple Fotos. Siehe <a href="privacy.html">Datenschutz</a>.',
      sup_contact_kicker: 'E-MAIL-SUPPORT',
      sup_contact_desc: 'Bug gefunden oder Wunsch für einen Film? Schreib uns jederzeit.',
      sup_email_btn: 'E-Mail senden',
      sup_copy_btn: 'Adresse kopieren',
      sup_copied: 'Kopiert ✓',
    },

    it: {
      brand: 'island cam',
      nav_overview: 'Panoramica',
      nav_features: 'Funzioni',
      nav_privacy: 'Privacy',
      nav_support: 'Supporto',
      nav_home: 'Home',
      nav_privacy_full: 'Privacy Policy',
      footer_note: '© 2026 island cam. Creata per iPhone.',

      idx_title: 'island cam — Fotocamera Istantanea nella Dynamic Island',
      idx_eyebrow: 'DYNAMIC ISLAND · FOTOCAMERA ISTANTANEA',
      idx_h1_html: 'La Dynamic Island,<br /><span class="serif-amber">Diventa Polaroid.</span>',
      idx_lead: 'Scatta e la foto esce dalla Dynamic Island. Agita l’iPhone per svilupparla, scrivi col pennarello, aggiungi sticker 3D e componi la tua scrivania fotografica.',
      idx_cta_store: 'Disponibile su App Store',
      idx_cta_privacy: 'Privacy sul dispositivo',
      idx_gallery_eyebrow: 'ARGENTO SPAZZOLATO · GRATIS',
      idx_gallery_title_html: 'Lo scatto, la stampa e l’attesa — nient’altro.',
      idx_gallery_desc: 'Scorri per scoprire la finitura Argento Spazzolato e le 23 pellicole classiche.',
      idx_f1_kicker: '01 · SCATTO',
      idx_f1_title: 'Tira giù, gira, scatta.',
      idx_f1_b1: 'La Dynamic Island si apre in un mirino live ed espelle la stampa istantanea.',
      idx_f1_b2: 'Ruota la ghiera metallica tra 23 pellicole elaborate interamente su iPhone.',
      idx_f1_b3: 'Scatta Live Photo o importa foto dalla libreria nei formati mini, SQUARE e WIDE.',
      idx_f2_kicker: '02 · DOPO LO SCATTO',
      idx_f2_title: 'Agita per sviluppare. Personalizza.',
      idx_f2_b1: 'La nebbia chimica svanisce mentre agiti, con avanzamento anche sulla Schermata di blocco.',
      idx_f2_b2: 'Pennarello a mano libera, timbri EXIF, 20 cornici in carta e 48 sticker 3D.',
      idx_f2_b3: 'Organizza le stampe sulla scrivania ed esporta collage 9:16 con un tocco.',
      idx_f3_kicker: '03 · LA FOTOCAMERA',
      idx_f3_title: '12 scocche e icone sincronizzate.',
      idx_f3_b1: 'Gratis con Argento Spazzolato, Rosso Island e Bianco Argilla, più pelle e titanio.',
      idx_f3_b2: 'Icona della Home e widget seguono automaticamente la finitura scelta.',
      idx_f4_kicker: '04 · 100% PRIVACY LOCALE',
      idx_f4_title: 'Le tue foto restano sul tuo iPhone.',
      idx_f4_b1: 'Nessun account, nessun server dello sviluppatore, nessun tracciamento.',
      idx_f4_b2: 'La posizione è spenta di default e viene inclusa solo se la attivi nelle Impostazioni.',
      idx_pro_eyebrow: 'SCATTO GRATUITO · ISLAND CAM+',
      idx_pro_title: 'Inizia gratis. Sblocca tutto con island cam+.',
      idx_pro_p1: 'Scatto, sviluppo e finitura Argento Spazzolato sono gratuiti. Pellicole extra, cornici, sticker 3D, scocche, Live Photo, WIDE e collage si sbloccano con island cam+.',
      idx_pro_p2: 'Piani settimanale, mensile, trimestrale o annuale (3 giorni di prova gratis) via App Store. Condivisione in famiglia inclusa.',
      idx_pro_btn1: 'Aiuto & FAQ',
      idx_pro_btn2: 'Leggi Privacy Policy',

      prv_title: 'Privacy Policy — island cam',
      prv_eyebrow: 'LEGALE · PRIVACY LOCALE',
      prv_h1: 'Informativa sulla privacy',
      prv_meta: 'island cam · Data di efficacia: 8 dicembre 2026',
      prv_toc_title: 'In questa pagina',
      toc_photos: 'Foto e collage',
      toc_camera: 'Fotocamera',
      toc_library: 'Libreria foto',
      toc_location: 'Posizione',
      toc_subs: 'Abbonamenti e rimborsi',
      toc_widgets: 'Widget e blocco',
      toc_notdo: 'Cosa non facciamo',
      toc_children: 'Minori e modifiche',
      toc_contact: 'Contatti',
      prv_body_html: `
        <div class="callout-box"><p><strong>In breve:</strong> island cam funziona al 100% sul dispositivo. Nessun account, nessuna vendita di dati, nessun tracker e nessun upload delle foto.</p></div>
        <h2 id="photos">Foto, disegni e collage</h2>
        <p>Foto, importazioni, scritte, sticker, cornici e collage restano salvati solo sul tuo iPhone (incluso lo spazio condiviso con i widget) e lasciano il dispositivo solo quando esporti o condividi.</p>
        <h2 id="camera">Fotocamera e Libreria foto</h2>
        <p>La fotocamera acquisisce foto e Live Photo elaborate localmente. La libreria viene usata solo per le foto scelte da te o per il salvataggio in esportazione.</p>
        <h2 id="location">Posizione</h2>
        <p>Disattivata di default. Se attivata nelle Impostazioni, serve solo per la mappa delle foto esportate.</p>
        <h2 id="subscriptions">Abbonamenti (island cam+), disdetta e rimborsi</h2>
        <p><strong>island cam+</strong> è gestito da Apple (settimanale, mensile, trimestrale o annuale con 3 giorni gratis; Condivisione in famiglia supportata). Eliminare l’app non annulla l’abbonamento: gestiscilo da <strong>Impostazioni &gt; tuo nome &gt; Abbonamenti &gt; island cam</strong>.</p>
        <p>I rimborsi sono gestiti da Apple su <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Annulla</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Rimborso</a>). Usa <strong>Ripristina acquisti</strong> nelle Impostazioni.</p>
        <h2 id="widgets">Widget e Schermata di blocco</h2>
        <p>Leggono solo dati già presenti sul dispositivo.</p>
        <h2 id="not-do">Cosa non fa l’app</h2>
        <ul><li>Nessun account</li><li>Nessuna vendita di dati</li><li>Nessun tracker o analitica di terze parti</li><li>Nessun caricamento del rullino</li></ul>
        <h2 id="children">Minori e aggiornamenti</h2>
        <p>Non rivolta a minori di 13 anni. Eventuali aggiornamenti saranno pubblicati qui con nuova data.</p>
        <h2 id="contact">Contatti</h2>
        <p>Scrivici a <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      sup_title: 'Supporto — island cam',
      sup_eyebrow: 'CENTRO ASSISTENZA',
      sup_h1: 'Come possiamo aiutarti?',
      sup_lead: 'Risposte rapide su scatto, codici offerta, abbonamenti e privacy.',
      faq1_q: 'Come apro la fotocamera, cambio pellicola o faccio zoom?',
      faq1_a_html: 'Tocca o trascina verso il basso la Dynamic Island. Ruota la ghiera metallica per 23 pellicole, scorri in orizzontale per mini/SQUARE/WIDE e in verticale per lo zoom.',
      faq2_q: 'Come riscatto un codice offerta App Store?',
      faq2_a_html: 'Apri <strong>Impostazioni</strong> o la schermata island cam+ e tocca <strong>Riscatta codice (Redeem Code)</strong> per aprire il pannello Apple.',
      faq3_q: 'Come ripristino gli acquisti o uso Condivisione in famiglia?',
      faq3_a_html: 'Tocca <strong>Ripristina acquisti</strong> nelle Impostazioni con lo stesso Apple ID o un account del gruppo Famiglia. Nessun addebito aggiuntivo.',
      faq4_q: 'Come annullo l’abbonamento o chiedo un rimborso?',
      faq4_a_html: '<p>Pagamenti e rimborsi sono gestiti da Apple.</p><ol><li>Annulla: <strong>Impostazioni &gt; tuo nome &gt; Abbonamenti &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Guida Apple</a>).</li><li>Rimborso: su <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Passaggi Apple</a>).</li></ol>',
      faq5_q: 'Dove vengono salvate le mie foto?',
      faq5_a_html: '100% sul tuo iPhone, senza cloud. Esporta le stampe preferite su Foto prima di eliminare l’app. Vedi la <a href="privacy.html">Privacy Policy</a>.',
      sup_contact_kicker: 'SUPPORTO VIA E-MAIL',
      sup_contact_desc: 'Hai trovato un bug o hai un suggerimento? Scrivici quando vuoi.',
      sup_email_btn: 'Invia e-mail',
      sup_copy_btn: 'Copia indirizzo',
      sup_copied: 'Copiato ✓',
    },

    'pt-BR': {
      brand: 'island cam',
      nav_overview: 'Início',
      nav_features: 'Recursos',
      nav_privacy: 'Privacidade',
      nav_support: 'Suporte',
      nav_home: 'Início',
      nav_privacy_full: 'Privacidade',
      footer_note: '© 2026 island cam. Feita para iPhone.',

      idx_title: 'island cam — Câmera Instantânea na Dynamic Island',
      idx_eyebrow: 'DYNAMIC ISLAND · CÂMERA INSTANTÂNEA',
      idx_h1_html: 'A Dynamic Island,<br /><span class="serif-amber">Vira Polaroid.</span>',
      idx_lead: 'Fotografe e a foto sai direto da ilha. Agite o iPhone para revelar, escreva com marcador, cole adesivos 3D e monte colagens na sua mesa analógica.',
      idx_cta_store: 'Disponível na App Store',
      idx_cta_privacy: 'Privacidade no dispositivo',
      idx_gallery_eyebrow: 'PRATA ESCOVADO · GRÁTIS',
      idx_gallery_title_html: 'O clique, a foto e a espera — sem excessos.',
      idx_gallery_desc: 'Deslize para conhecer o acabamento Prata Escovado e os 23 filmes clássicos.',
      idx_f1_kicker: '01 · FOTOGRAFAR',
      idx_f1_title: 'Puxe, gire e clique.',
      idx_f1_b1: 'A Dynamic Island abre em um visor ao vivo e ejeta uma foto instantânea ao clicar.',
      idx_f1_b2: 'Gire o disco metálico tátil por 23 filmes clássicos processados no seu iPhone.',
      idx_f1_b3: 'Capture Live Photos ou importe da galeria nos formatos mini, SQUARE e WIDE.',
      idx_f2_kicker: '02 · DEPOIS DO CLIQUE',
      idx_f2_title: 'Agite para revelar. Personalize.',
      idx_f2_b1: 'Veja a névoa química clarear ao agitar e acompanhe pela Tela Bloqueada.',
      idx_f2_b2: 'Escreva com marcador, adicione carimbos EXIF, 20 molduras de papel e 48 adesivos 3D.',
      idx_f2_b3: 'Organize suas fotos na mesa e exporte colagens 9:16 com um toque.',
      idx_f3_kicker: '03 · A CÂMERA',
      idx_f3_title: '12 corpos e ícones sincronizados.',
      idx_f3_b1: 'Começa grátis com Prata Escovado, Vermelho Island e Branco Argila, além de couro e titânio.',
      idx_f3_b2: 'O ícone na Tela de Início e os widgets acompanham automaticamente a cor escolhida.',
      idx_f4_kicker: '04 · 100% PRIVACIDADE LOCAL',
      idx_f4_title: 'Suas fotos nunca saem do iPhone.',
      idx_f4_b1: 'Sem conta, sem servidores do desenvolvedor, sem rastreadores ou análises de terceiros.',
      idx_f4_b2: 'Localização desativada por padrão e gravada apenas se você ativar nos Ajustes.',
      idx_pro_eyebrow: 'GRÁTIS PARA CLICAR · ISLAND CAM+',
      idx_pro_title: 'Comece grátis. Desbloqueie tudo com o island cam+.',
      idx_pro_p1: 'Fotografar, revelar e usar o corpo Prata Escovado são gratuitos. Filmes extras, molduras, adesivos 3D, corpos, Live Photos, WIDE e colagens são liberados com o island cam+.',
      idx_pro_p2: 'Planos semanal, mensal, trimestral ou anual (teste grátis de 3 dias) via App Store. Compatível com Compartilhamento Familiar.',
      idx_pro_btn1: 'Ajuda & FAQ',
      idx_pro_btn2: 'Ler Política de Privacidade',

      prv_title: 'Política de Privacidade — island cam',
      prv_eyebrow: 'LEGAL · PRIVACIDADE LOCAL',
      prv_h1: 'Política de Privacidade',
      prv_meta: 'island cam · Vigência: 8 de dezembro de 2026',
      prv_toc_title: 'Nesta página',
      toc_photos: 'Fotos e colagens',
      toc_camera: 'Câmera',
      toc_library: 'Fototeca',
      toc_location: 'Localização',
      toc_subs: 'Assinaturas e reembolsos',
      toc_widgets: 'Widgets e tela',
      toc_notdo: 'O que não fazemos',
      toc_children: 'Crianças e alterações',
      toc_contact: 'Contato',
      prv_body_html: `
        <div class="callout-box"><p><strong>Resumo:</strong> o island cam funciona 100% no seu dispositivo. Sem conta, sem venda de dados, sem rastreamento e sem envio de fotos para servidores.</p></div>
        <h2 id="photos">Fotos, desenhos e colagens</h2>
        <p>Suas fotos, importações, rabiscos, adesivos, molduras e colagens ficam armazenados apenas no seu iPhone (incluindo o espaço compartilhado com os widgets) e só saem quando você exporta ou compartilha.</p>
        <h2 id="camera">Câmera e Fototeca</h2>
        <p>A câmera captura fotos e Live Photos processadas localmente. A fototeca só é acessada quando você escolhe uma imagem ou salva uma exportação.</p>
        <h2 id="location">Localização</h2>
        <p>Desativada por padrão. Se ativada nos Ajustes, serve apenas para exibir o local no mapa do app Fotos ao exportar.</p>
        <h2 id="subscriptions">Assinaturas (island cam+), cancelamento e reembolsos</h2>
        <p><strong>island cam+</strong> é gerenciado pela Apple (semanal, mensal, trimestral ou anual com 3 dias grátis; Compartilhamento Familiar suportado). Apagar o app não cancela a assinatura: gerencie em <strong>Ajustes &gt; seu nome &gt; Assinaturas &gt; island cam</strong>.</p>
        <p>Reembolsos são decididos pela Apple em <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Cancelar</a> · <a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Reembolso</a>). Use <strong>Restaurar Compras</strong> nos Ajustes.</p>
        <h2 id="widgets">Widgets e Tela Bloqueada</h2>
        <p>Leem apenas dados já armazenados localmente no seu iPhone.</p>
        <h2 id="not-do">O que o app não faz</h2>
        <ul><li>Não pede conta</li><li>Não vende informações</li><li>Não usa rastreadores ou análises de terceiros</li><li>Não envia sua galeria</li></ul>
        <h2 id="children">Crianças e atualizações</h2>
        <p>Não destinado a menores de 13 anos. Atualizações serão publicadas nesta página com nova data.</p>
        <h2 id="contact">Contato</h2>
        <p>Dúvidas podem ser enviadas para <a href="mailto:bestus887@gmail.com">bestus887@gmail.com</a>.</p>`,

      sup_title: 'Suporte — island cam',
      sup_eyebrow: 'CENTRAL DE AJUDA',
      sup_h1: 'Como podemos ajudar?',
      sup_lead: 'Respostas rápidas sobre captura, códigos promocionais, assinaturas e privacidade.',
      faq1_q: 'Como abrir a câmera, trocar de filme ou dar zoom?',
      faq1_a_html: 'Toque ou puxe a Dynamic Island para baixo. Gire a roda metálica para 23 filmes, arraste na horizontal para mini/SQUARE/WIDE e na vertical para dar zoom.',
      faq2_q: 'Como resgatar um código promocional da App Store?',
      faq2_a_html: 'Abra <strong>Ajustes</strong> no island cam ou a tela do island cam+ e toque em <strong>Resgatar Código (Redeem Code)</strong> para abrir a tela oficial da Apple.',
      faq3_q: 'Como restaurar compras ou usar o Compartilhamento Familiar?',
      faq3_a_html: 'Toque em <strong>Restaurar Compras</strong> nos Ajustes usando o mesmo ID Apple da compra ou de um membro do mesmo grupo familiar. Sem nova cobrança.',
      faq4_q: 'Como cancelar minha assinatura ou pedir reembolso?',
      faq4_a_html: '<p>Pagamentos e reembolsos são gerenciados pela Apple.</p><ol><li>Cancelar: <strong>Ajustes &gt; seu nome &gt; Assinaturas &gt; island cam</strong> (<a href="https://support.apple.com/HT202039" target="_blank" rel="noopener">Guia da Apple</a>).</li><li>Reembolso: solicite em <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a> (<a href="https://support.apple.com/HT204084" target="_blank" rel="noopener">Passos da Apple</a>).</li></ol>',
      faq5_q: 'Onde minhas fotos ficam salvas?',
      faq5_a_html: '100% no seu iPhone, sem nuvem. Exporte suas fotos favoritas para o app Fotos antes de desinstalar. Veja a <a href="privacy.html">Política de Privacidade</a>.',
      sup_contact_kicker: 'SUPORTE POR E-MAIL',
      sup_contact_desc: 'Encontrou um bug ou quer sugerir um filme? Escreva para nós.',
      sup_email_btn: 'Enviar e-mail',
      sup_copy_btn: 'Copiar e-mail',
      sup_copied: 'Copiado ✓',
    },
  };

  function resolveLang(raw) {
    if (!raw) return null;
    const norm = raw.trim().toLowerCase();
    if (norm === 'zh' || norm.startsWith('zh-hans') || norm === 'zh-cn' || norm === 'zh-sg') return 'zh-Hans';
    if (norm.startsWith('zh-hant') || norm === 'zh-tw' || norm === 'zh-hk' || norm === 'zh-mo') return 'zh-Hant';
    if (norm.startsWith('pt')) return 'pt-BR';
    for (const item of SUPPORTED) {
      if (item.code.toLowerCase() === norm || norm.startsWith(item.code.toLowerCase() + '-')) {
        return item.code;
      }
    }
    return null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(location.search);
    const fromQuery = resolveLang(params.get('lang'));
    if (fromQuery) return fromQuery;
    try {
      const fromStorage = resolveLang(localStorage.getItem('islandcam_site_lang'));
      if (fromStorage) return fromStorage;
    } catch (e) {}
    const browserList = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (const candidate of browserList) {
      const matched = resolveLang(candidate);
      if (matched) return matched;
    }
    return 'en';
  }

  let currentLang = 'en';

  function applyLanguage(code, persist) {
    const lang = T[code] ? code : 'en';
    currentLang = lang;
    const dict = T[lang];
    document.documentElement.lang = lang;

    const titleKey = document.body.dataset.titleKey;
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const select = document.getElementById('langSelect');
    if (select && select.value !== lang) select.value = lang;

    if (persist) {
      try { localStorage.setItem('islandcam_site_lang', lang); } catch (e) {}
    }
  }

  function init() {
    const select = document.getElementById('langSelect');
    if (select) {
      select.innerHTML = SUPPORTED.map(item => `<option value="${item.code}">${item.label}</option>`).join('');
      select.addEventListener('change', () => applyLanguage(select.value, true));
    }

    const initial = detectInitialLang();
    applyLanguage(initial, false);

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText('bestus887@gmail.com').then(() => {
          const dict = T[currentLang] || T.en;
          copyBtn.textContent = dict.sup_copied;
          setTimeout(() => {
            copyBtn.textContent = (T[currentLang] || T.en).sup_copy_btn;
          }, 1800);
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
