import { Card } from '../components/ui'
import { DataQualityChart, EngineerValueChart, EngineerWorkloadChart, TeamSplitChart } from '../components/charts'
import { fmtMn } from '../data/opportunities'
import { useDataScope } from '../data/DataScopeContext'

export default function Insights() {
  const { stats: s, scope } = useDataScope()
  const bidsLine = s.submittedValueUsd
    ? `LKR bids ${fmtMn(s.submittedValue)} Mn · USD bids $${fmtMn(s.submittedValueUsd)} Mn`
    : `Bids dispatched ${fmtMn(s.submittedValue)} Mn`

  return (
    <div className="mx-auto max-w-[1120px] space-y-5">
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <SummaryTile
          label="Summary"
          body={
            scope === 'weekly'
              ? `This week: projected pipeline ${fmtMn(s.projectedPipeline)} Mn across ${s.total} opportunities. ${bidsLine}. ${s.submitted.length} submitted.`
              : `Overall record: ${s.total} opportunities · projected ${fmtMn(s.projectedPipeline)} Mn · ${bidsLine} · ${s.pending.length} still pending.`
          }
        />
        <SummaryTile
          label="Risks"
          body={
            scope === 'weekly'
              ? `Siyapatha Finance bid dispatched at 666.6 Mn against a 1.5 Bn projected sizing — the only deal reported this week, so the pipeline rests on one CICS opportunity. Won / Lost not yet recorded. ${s.pending.length} deals still open this week.`
              : `${s.stale.length} stale deals need reconfirmation. Concentration risk on large CICS opportunities (EDL / NSBM).`
          }
        />
        <SummaryTile
          label="Required data"
          body={`Win ratio needs Won/Lost on ${s.submitted.length} submitted bid(s). ${s.unsized.length} of ${s.total} deals still lack a value.`}
        />
      </section>

      <section className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <TeamSplitChart />
        <EngineerWorkloadChart />
        <EngineerValueChart />
        <DataQualityChart />
      </section>

      <Card className="p-4">
        <h3 className="text-[13px] font-semibold text-slate-900">Recommended actions</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[13px] text-slate-600">
          <li>Track the Siyapatha Finance RFP PROMIS202601 evaluation (bid 666.6 Mn vs 1.5 Bn projected) and record Won / Lost.</li>
          <li>Confirm whether the Department of Meteorology tender (budget 250 Mn) was submitted on 11 Dec and capture its bid value.</li>
          <li>Capture the bid value for the Rockland 12-AP replacement (submitted 4 Dec).</li>
          <li>Confirm MiniMinds Port City status — not reported this week after three weeks at NI.</li>
        </ol>
      </Card>
    </div>
  )
}

function SummaryTile({ label, body }: { label: string; body: string }) {
  return (
    <Card className="p-4">
      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-700">{body}</p>
    </Card>
  )
}
