// GPL-3.0-only
import {resetUi} from '../src/updates/service.mjs';
console.log(resetUi() ? '已备份更新缓存，下次启动将使用内置界面。' : '当前没有更新缓存。');
