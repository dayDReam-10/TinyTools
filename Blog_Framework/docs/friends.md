# 添加友链

编辑 config/site.js 的 friends 数组，一个对象就是一张卡片：

```js
friends: [
    {
        name: '朋友的昵称',
        url: 'https://example.org/',
        description: '朋友的简介',
        avatar: 'assets/images/friends/avatar.png'
    }
],
```

头像文件放到 public/assets/images/friends/。avatar 留空时使用站点默认头像，域名由 url 自动提取。名称、简介由使用者自行填写；支持 http/https 地址，在新标签页打开。

运行 npm run build 后打开 Friends.html。首页、列表和详情会自动增加 Friends 按钮，友链页本身只显示 HOME 和 BLOG。头像与域名同步上浮，名称和简介随后展开；日夜模式、雨背景和减少动态效果设置沿用全站。

删除数组中的对象即可移除朋友。框架默认 `friends: []`，因此不会生成友链页，也不会显示入口。请在你自己的博客配置中添加私人友链，避免把个人关系发布到模板仓库。
