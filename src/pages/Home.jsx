import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CardButton from "../components/CardButton.jsx";
import ThemeSheet from "../components/ThemeSheet.jsx";
import MiniCalendar from "../components/MiniCalendar.jsx";

export default function Home() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [marked, setMarked] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("maxapp_calendar_v1");
      const data = raw ? JSON.parse(raw) : [];
      if (Array.isArray(data)) setMarked(Array.from(new Set(data.map(x => x.date))));
    } catch {}
  }, []);

  return (
    <div className="wrap">
      <header className="homeHeader">
        <div className="homeTopRow">
          <div>
            <div className="homeTitle">MAX APP</div>
                      </div>
          <button className="iconBtn" onClick={() => setOpen(true)} aria-label="settings" type="button">⚙️</button>
        </div>
      </header>

      <main className="content">
        <div className="grid">
          <CardButton icon="🍕" title="배달비 나누기" desc="더치페이 자동 계산" onClick={() => nav("/delivery")} />
          <CardButton icon="💳" title="정산" desc="누가 누구에게 얼마" onClick={() => nav("/settle")} />
          <CardButton icon="🍜" title="뭐먹지" desc="조건으로 걸러서 결정" onClick={() => nav("/pick")} />
          <CardButton icon="🧠" title="사도 되나?" desc="소비 판단 도우미" onClick={() => nav("/spend")} />
          <CardButton icon="💊" title="복용 알림" desc="복용 체크 + 알림" onClick={() => nav("/med")} />
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <div className="sectionTitle">이번 달</div>
          <div
            className="calPreview"
            onClick={() => nav("/calendar")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") nav("/calendar");
            }}
          >
            <MiniCalendar marked={marked} />
          </div>
          <button className="ghostBtn" onClick={() => nav("/calendar")} type="button">
            + 일정 추가 / 보기
          </button>
        </div>

      </main>

      <ThemeSheet open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
