// `highlight.js` 전체(언어 190여 개, 약 1MB)를 모든 페이지에 싣지 않도록
// 자주 쓰는 언어 묶음(lib/common, 36개)에 몇 개만 더해 등록한다.
// common 에 없는 언어가 필요하면 아래에 registerLanguage 로 추가한다.
import hljs from 'highlight.js/lib/common'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import powershell from 'highlight.js/lib/languages/powershell'
import scheme from 'highlight.js/lib/languages/scheme'
import * as params from '@params'

hljs.registerLanguage('dockerfile', dockerfile)
hljs.registerLanguage('powershell', powershell)
hljs.registerLanguage('scheme', scheme)

const defaultOptions = {
  ignoreUnescapedHTML: true
}

hljs.configure({
    ...defaultOptions,
    ...(params.syntaxhighlight?.hljs || {}),
});
hljs.highlightAll();
