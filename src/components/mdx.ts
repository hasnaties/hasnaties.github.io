/** Components available inside MDX content without imports. */
import Badge from './Badge.astro';
import Decision from './Decision.astro';
import Metric from './Metric.astro';
import MetricGrid from './MetricGrid.astro';
import Todo from './Todo.astro';
import CallCenterDiagram from '../diagrams/call-center.svg.astro';
import ComplianceDiagram from '../diagrams/compliance.svg.astro';
import AiWritingDiagram from '../diagrams/ai-writing.svg.astro';

export const mdxComponents = {
  Badge,
  Decision,
  Metric,
  MetricGrid,
  Todo,
  CallCenterDiagram,
  ComplianceDiagram,
  AiWritingDiagram,
};
