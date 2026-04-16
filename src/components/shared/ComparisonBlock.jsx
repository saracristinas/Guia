import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';

export default function ComparisonBlock({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="grid md:grid-cols-2 gap-3">
          <div className="bg-destructive/5 border border-destructive/15 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-wide text-destructive">Evite</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">{item.bad}</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-wide text-green-700">Prefira</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">{item.good}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
