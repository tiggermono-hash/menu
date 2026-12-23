<header style="display:flex; justify-content:space-between; align-items:center; padding:12px;">
  <strong>메뉴판</strong>
  <div id="table-badge-slot"></div>
</header>

<script src="./table-gate.js"></script>
<script>
  let currentSession = null;

  window.EMenuTableGate.init({
    badgeContainer: document.getElementById("table-badge-slot"),
    presets: ["1", "2", "3", "4", "5", "6", "7", "8", "T01", "T02", "룸1", "룸2"],
    onReady: (session) => {
      currentSession = session;
      console.log("확정된 세션:", session); // { storeId, tableNo }
    }
  });

  // 주문/호출 전송 시 payload에 store_id, table_no 포함
  async function sendStaffCall(supabaseClient) {
    if (!currentSession?.tableNo) return;
    const payload = window.EMenuTableGate.buildCallPayload(currentSession, "직원호출");
    await supabaseClient.from("call_events").insert(payload);
  }
</script>