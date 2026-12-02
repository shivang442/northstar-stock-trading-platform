export default function PriceChart({ positive = true, compact = false }) {
  const values = [34,39,36,43,40,46,42,51,48,53,47,58,54,61,57,65,59,68,63,74,69,77,73,83,78,88,82,92,87,96]
  const points = values.map((v,i)=>`${(i/(values.length-1))*600},${compact?100-v*.72:190-v*1.65}`).join(' ')
  const area = `0,${compact?100:190} ${points} 600,${compact?100:190}`
  const color = positive ? '#4bd6a0' : '#ff7185'
  return <svg className="price-chart" viewBox={`0 0 600 ${compact?110:210}`} preserveAspectRatio="none" role="img" aria-label="Illustrative trend line"><defs><linearGradient id={positive?'chartFillGreen':'chartFillRed'} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity=".22"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs>{!compact && [45,90,135,180].map(y=><line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#253044" strokeDasharray="4 7"/>)}<polygon points={area} fill={`url(#${positive?'chartFillGreen':'chartFillRed'})`}/><polyline points={points} fill="none" stroke={color} strokeWidth="2.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"/></svg>
}
