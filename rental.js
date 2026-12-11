/* Public rental facts only; no order reference, guest data or voucher image. */
function renderRentalSteps(){return `<div class="rental-steps" aria-label="取車與還車步驟">
  <div class="rental-step-group"><h3>取車 · 1/13（三）</h3><ol>
    <li><strong>入境、領行李</strong><span>CI 0120 日本時間 10:50 抵達；入境與領行李合計粗估 90–150 分鐘。</span></li>
    <li class="confirmed"><strong>抵達後通知店家即可取車</strong><span>已與供應商溝通確認，不受原預約 11:00 限制。</span></li>
    <li><strong>前往与根門市</strong><span>依訂單指示至接駁區或自行前往；集合點與時刻尚待供應商確認。</span></li>
    <li><strong>取車驗車</strong><span>核對車況、保險與 ETC，午餐簡單解決。</span></li>
  </ol></div>
  <div class="rental-step-group return"><h3>還車 · 1/18（一）</h3><ol>
    <li><strong>09:00 離開飯店，先加油</strong><span>是否須加滿及收據，以實際租約為準。</span></li>
    <li><strong>10:15 提前抵達与根門市</strong><span>地址為豊見城市与根 8-8，不是機場航廈。</span></li>
    <li><strong>11:00 前完成交接</strong><span>預留檢車、確認帳單與遺留物檢查。</span></li>
    <li><strong>還車後改搭車去瀨長島</strong><span>優先安排計程車；不可假設免費接駁會送到瀨長島。</span></li>
  </ol></div>
</div>`;}
function renderRentalWarning(){return `<div class="rental-confirmed" role="note"><strong>已確認：抵達後通知即可取車</strong><p>${escapeHTML(rentalBooking.pickupConflict)}</p></div>`;}
function renderRentalOverview(){const b=rentalBooking,p=places.rental;return `<div class="flight-section-heading"><div><span>RENTAL CAR NOTES</span><h2>租車資訊，先對好時間。</h2></div><small>依你提供的租車訂單截圖</small></div>${renderRentalWarning()}<article class="rental-card"><div class="rental-provider"><div><strong>${b.provider}</strong><p>${b.car} · ${b.category}</p></div><span>已提供預訂資料</span></div><dl class="rental-facts"><div><dt>原預約取車 · 日本時間</dt><dd>${b.pickupDate}<br><strong>${b.pickupTime}</strong><small>已溝通確認：抵達後通知即可取車</small></dd></div><div><dt>預約還車 · 日本時間</dt><dd>${b.returnDate}<br><strong>${b.returnTime} 前完成交接</strong><small>行程建議 10:15 提前到店</small></dd></div></dl>${renderRentalSteps()}<div class="rental-specs"><span>${b.seats} 人座</span><span>${b.luggage} 件行李（平台標示）</span><span>${b.transmission}</span><span>空調</span></div><p class="rental-fine-print">車型為「或同級」，不保證指定車款；行李能否放入仍視箱子尺寸及實際車型。</p><div class="rental-location"><strong>取車／還車同一門市</strong><p>訂單門市顯示：${b.branchLabel}</p><p>${p.address}<br>${b.englishAddress}</p><p>此地址在豊見城市与根，不是機場航廈內的櫃檯。</p><div class="card-actions">${link(mapURL('rental'),'門市地圖 ↗','button primary')}${link(p.url,'門市與接駁參考 ↗')}<a class="button" href="tel:+818098509777">電話 ${p.phone}</a><button class="button" data-print-single="rental">只印這張租車單</button></div><small>電話與接駁參考來自 Tabirai 門市頁；優先使用你的原訂單「聯絡供應商」。</small></div><details class="rental-extra"><summary>接駁參考與尚待確認項目</summary><p>${escapeHTML(b.shuttleNote)}</p><p>${escapeHTML(b.unknowns)}</p><p>未代為修改、取消或聯絡供應商；公開網站不保存租車訂單編號或原始截圖。</p></details></article>`;}
function renderRentalDayNotice(index){if(index===0)return renderRentalWarning();if(index===5)return `<div class="rental-day-notice"><strong>已訂 1/18 11:00 還車 · 日本時間</strong><p>09:00 離開飯店 → 加油 → 10:15 抵達与根門市 → 11:00 前完成還車。還車後改搭車去瀨長島，下午無自駕。</p></div>`;return '';}
