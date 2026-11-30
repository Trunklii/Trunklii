/* ═════════════════════════════════════
   UTM を予約ページへ引き継ぐ（2026-11-30「ポータルにウェブ・SNS分析を入れる」第1段階）
   - HP を最初に開いたときの utm_*（キャンペーンの目印）と、外から来た元（instagram.com など）を覚える
   - 予約ページ（reserve.trunklii.com）へのリンクを押したとき、覚えた値を URL に付けて渡す
     → 予約システムが「どこから来た予約か」を予約に残す（予約管理 /desk/ads で見る）
   - 覚える場所はこのタブの sessionStorage だけ（タブを閉じると消える）。個人の情報は扱わない
   ═════════════════════════════════════ */
(function(){
  var K = 'tp_utm', R = 'tp_ref', KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  function get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } }
  function set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} }
  try {
    var p = new URLSearchParams(location.search), a = {}, has = false;
    KEYS.forEach(function(k){ var v = p.get(k); if (v) { a[k] = v.slice(0,100); has = true; } });
    if (has) set(K, JSON.stringify(a));   // 新しいキャンペーンで来たら上書き
    if (!get(R) && document.referrer) {
      var h = new URL(document.referrer).hostname;
      if (h && !/(^|\.)trunklii\.com$/.test(h)) set(R, h);
    }
  } catch(e){}
  function carry(ev){
    var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!el) return;
    var u; try { u = new URL(el.href, location.href); } catch(e){ return; }
    if (u.hostname !== 'reserve.trunklii.com') return;
    var a = null; try { a = JSON.parse(get(K) || 'null'); } catch(e){}
    var ref = get(R);
    if (a && !u.searchParams.get('utm_source')) KEYS.forEach(function(k){ if (a[k]) u.searchParams.set(k, a[k]); });
    if (ref && !u.searchParams.get('tp_ref')) u.searchParams.set('tp_ref', ref);
    el.href = u.toString();
  }
  document.addEventListener('click', carry, true);
  document.addEventListener('auxclick', carry, true);
})();
