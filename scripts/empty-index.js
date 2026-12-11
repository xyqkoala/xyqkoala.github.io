'use strict';

// 没有文章时，Hexo 默认不会生成首页和归档页。
// 这里补一个空状态页面，保证站点为空时导航和首页仍然可访问。
hexo.extend.generator.register('empty-index', function (locals) {
  if (locals.posts.length) return;

  const data = {
    posts: locals.posts,
    total: 0,
    current: 1,
    current_url: '/',
    prev: 0,
    prev_link: '',
    next: 0,
    next_link: ''
  };

  return [
    {
      path: 'index.html',
      layout: 'index',
      data: Object.assign({}, data, { __index: true })
    },
    {
      path: 'archives/index.html',
      layout: 'archive',
      data: Object.assign({}, data, { archive: true })
    }
  ];
});
