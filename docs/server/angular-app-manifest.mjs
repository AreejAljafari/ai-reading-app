
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/ai-reading-app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/ai-reading-app"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 511, hash: '723a092fea4226394f7fcbf3b127238a2ec7f560e2dc9fbf755cb3a0c69364f8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1024, hash: '1997efd4b382173d1ffc8a921679e0b20e2cdab3e23e9a9c088d01a07dade76b', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 7088, hash: '1ba04fd392276028a2d91e49e366d8e52b3c84e07cdbec2bc0b4e3737468daf3', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
