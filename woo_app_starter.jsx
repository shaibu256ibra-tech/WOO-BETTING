import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WooVIPBettingApp() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [isVIP, setIsVIP] = useState(false);

  const freeTips = [
    { match: "Football", tip: "Over 1.5 Goals", confidence: "Medium" },
  ];

  const vipTips = [
    { match: "Aviator VIP", tip: "Auto cashout x2.00 – x2.30", confidence: "High" },
    { match: "Football VIP", tip: "Correct Score 2–1", confidence: "High" },
    { match: "Basketball VIP", tip: "Away Team +5.5", confidence: "High" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black p-4 flex items-center justify-center">
      <Card className="w-full max-w-lg rounded-2xl shadow-2xl border border-purple-700">
        <CardContent className="p-6 space-y-5">
          <h1 className="text-3xl font-extrabold text-center text-purple-500">WOO VIP BETTING 💎</h1>
          <p className="text-center text-sm text-gray-400">VIP tips for smart bettors only</p>

          {!joined ? (
            <div className="space-y-3">
              <Input
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Button className="w-full" onClick={() => username && setJoined(true)}>
                Enter App
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-center font-semibold text-white">Welcome, {username} 👋</p>

              <div className="space-y-2">
                <h2 className="font-bold text-purple-400">Free Tips</h2>
                {freeTips.map((item, i) => (
                  <div key={i} className="rounded-xl p-3 bg-gray-800 text-white">
                    <div className="font-bold">{item.match}</div>
                    <div className="text-sm">Tip: {item.tip}</div>
                    <div className="text-xs text-purple-400">Confidence: {item.confidence}</div>
                  </div>
                ))}
              </div>

              {!isVIP ? (
                <div className="rounded-xl p-4 bg-purple-900 text-white space-y-3">
                  <h3 className="font-bold text-center">Unlock VIP Tips 💎</h3>
                  <p className="text-sm text-center">Pay UGX 10,000 / week</p>
                  <Button className="w-full" onClick={() => setIsVIP(true)}>
                    Pay with MTN / Airtel Money
                  </Button>
                  <p className="text-xs text-center text-gray-300">
                    Demo payment (real integration can be added)
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <h2 className="font-bold text-yellow-400">VIP Tips 🔥</h2>
                  {vipTips.map((item, i) => (
                    <div key={i} className="rounded-xl p-3 bg-yellow-50">
                      <div className="font-bold">{item.match}</div>
                      <div className="text-sm">Tip: {item.tip}</div>
                      <div className="text-xs text-yellow-600">Confidence: {item.confidence}</div>
                    </div>
                  ))}
                </div>
              )}

              <Button variant="outline" className="w-full" onClick={() => {
                setJoined(false);
                setIsVIP(false);
              }}>
                Logout
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
