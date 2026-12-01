import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Props {
  percentage: number; // 0 to 100
  size?: number; // width & height in px
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export const D3ProgressRing: React.FC<Props> = ({
  percentage,
  size = 180,
  strokeWidth = 16,
  label,
  sublabel,
  primaryColor = '#6366f1', // indigo-500
  secondaryColor = '#1e293b' // slate-800
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = size;
    const height = size;
    const radius = Math.min(width, height) / 2 - strokeWidth;

    // Clear previous SVG content
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    const arcGenerator = d3.arc<any>()
      .innerRadius(radius - strokeWidth / 2)
      .outerRadius(radius + strokeWidth / 2)
      .startAngle(0)
      .cornerRadius(strokeWidth / 2);

    // Background track arc
    svg.append('path')
      .datum({ endAngle: 2 * Math.PI })
      .style('fill', secondaryColor)
      .attr('d', arcGenerator);

    // Foreground progress arc
    const clampedPercent = Math.max(0, Math.min(100, percentage));
    const targetAngle = (clampedPercent / 100) * (2 * Math.PI);

    const progressArc = svg.append('path')
      .datum({ endAngle: 0 })
      .style('fill', primaryColor)
      .attr('d', arcGenerator);

    // Transition animation
    progressArc.transition()
      .duration(1200)
      .attrTween('d', (d: any) => {
        const interpolate = d3.interpolate(d.endAngle, targetAngle);
        return (t: number) => {
          d.endAngle = interpolate(t);
          return arcGenerator(d) || '';
        };
      });

  }, [percentage, size, strokeWidth, primaryColor, secondaryColor]);

  return (
    <div className="flex flex-col items-center justify-center relative p-3">
      <svg ref={svgRef} className="overflow-visible" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-2xl font-bold font-mono text-white tracking-tight">
          {percentage.toFixed(1)}%
        </span>
        {label && (
          <span className="text-[11px] font-semibold text-slate-300 mt-0.5">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[10px] text-slate-400 font-mono">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
