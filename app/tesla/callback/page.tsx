"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CallbackContent() {
  const params = useSearchParams();
  const code = params.get("code");
  const error = params.get("error");

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
        <div className="bg-gray-900 rounded-2xl border border-red-500/30 p-8 max-w-lg w-full text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Authorization Failed</h1>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!code) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
        <div className="bg-gray-900 rounded-2xl border border-gray-700/50 p-8 max-w-lg w-full text-center">
          <p className="text-gray-400">No authorization code received.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
      <div className="bg-gray-900 rounded-2xl border border-cyan-400/30 p-8 max-w-lg w-full text-center">
        <h1 className="text-2xl font-bold text-cyan-400 mb-2">Tesla Authorized</h1>
        <p className="text-gray-400 mb-6 text-sm">Copy this code to complete setup:</p>
        <code className="block bg-gray-950 border border-gray-700 rounded-lg p-4 text-green-400 font-mono text-sm break-all select-all">
          {code}
        </code>
        <p className="text-gray-600 text-xs mt-4">You can close this tab after copying.</p>
      </div>
    </div>
  );
}

export default function TeslaCallback() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-950" />}>
      <CallbackContent />
    </Suspense>
  );
}
