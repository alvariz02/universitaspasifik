'use client'

import { TrendingUp } from 'lucide-react'

interface Statistic {
  id: number
  label: string
  value: string
  icon?: string
  trend?: string
  description?: string
}

interface QuickStatsProps {
  statistics: Statistic[]
}

export default function QuickStats({ statistics }: QuickStatsProps) {
  return (
    <section className="bg-slate-50 py-6 md:py-8">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {statistics.map((stat) => (
            <article key={stat.id} className="site-card relative overflow-hidden p-4 text-left md:p-5">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-[#b78a36]" />
              <div className="mb-1 flex items-baseline gap-2">
                <span className="text-2xl font-semibold leading-none text-unipas-primary md:text-3xl">
                    {stat.value}
                </span>
                {stat.trend && (
                  <span className="inline-flex items-center text-xs text-emerald-700">
                    <TrendingUp aria-hidden="true" className="mr-1 h-3 w-3" />
                    {stat.trend}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-medium leading-snug text-slate-600 md:text-base">{stat.label}</h3>
              {stat.description && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
