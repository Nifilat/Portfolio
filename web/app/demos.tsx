"use client";

import { useEffect, useState } from "react";

const START = 50000;
const PRICE = 12500;
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function PayDemo() {
  const [taps, setTaps] = useState(0);
  const paid = taps > 0;
  const status = !paid
    ? "Tap pay, then keep tapping."
    : taps === 1
      ? "Paid once. Now try to pay again."
      : `${taps} taps, 1 charge. The extra ${taps === 2 ? "one was" : `${taps - 1} were`} ignored.`;

  return (
    <div className="demo">
      <div className="bankcard" key={taps} data-hit={taps > 1 ? "repeat" : paid ? "paid" : undefined}>
        <span className="chip" />
        <strong>{naira(paid ? START - PRICE : START)}</strong>
        <small>Balance</small>
        <i>•••• 2026</i>
      </div>
      <div className="controls">
        <button type="button" onClick={() => setTaps(taps + 1)}>Pay {naira(PRICE)}</button>
        {paid && <button type="button" className="plain" onClick={() => setTaps(0)}>Start over</button>}
      </div>
      <p role="status">{status}</p>
    </div>
  );
}

const answers = ["Nothing", "It gets recorded", "The page closes"];

/** A tiny exam that really does notice when the visitor leaves the tab. */
export function ExamDemo() {
  const [left, setLeft] = useState(600);
  const [picked, setPicked] = useState<number | null>(null);
  const [exits, setExits] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 600)), 1000);
    const away = () => { if (document.hidden) setExits((n) => n + 1); };
    document.addEventListener("visibilitychange", away);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", away); };
  }, []);

  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  return (
    <div className="demo">
      <div className="paper" key={exits} data-hit={exits ? "repeat" : undefined}>
        <div className="top"><span>Question 1 of 1</span><time>{clock}</time></div>
        <fieldset>
          <legend>What happens if you leave this tab during the exam?</legend>
          {answers.map((answer, i) => (
            <label key={answer}>
              <input type="radio" name="answer" checked={picked === i} onChange={() => setPicked(i)} />
              {answer}
            </label>
          ))}
        </fieldset>
      </div>
      <p role="status">
        {exits > 0
          ? `You left the exam ${exits === 1 ? "once" : `${exits} times`}. It's been recorded.`
          : picked === 1 ? "Correct. Switch to another tab and come back."
          : picked === null ? "Pick an answer." : "Not quite. Switch to another tab and see."}
      </p>
    </div>
  );
}
