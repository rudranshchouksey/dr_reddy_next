'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ChartOptions,
  ChartData,
  Plugin,
} from 'chart.js';
import {
  Box,
  Grid,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tab,
} from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { IMAGE_BASE_URL } from '@/lib/config/config';
import '@/components/pages/contact-us/style.scss';
import TrendTabChart from './TrendTabChart';
import ReddyTypography from '@/components/common/ReddyTypography';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export type HoldingSummary = {
  category: string;
  shares: string;
  percentage: string;
};

export function extractGroupHoldings(data: Record<string, string[] | string>): HoldingSummary[] {
  const result: HoldingSummary[] = [];
  const categoryIndices: Record<string, number> = {
    "Promoters' Holdings:": 3,
    "Public Holdings:": 8,
    "Foreign Holdings:": 14,
    "Others": 15,
  };

  for (const [category, index] of Object.entries(categoryIndices)) {
    const row = data[index.toString()] as string[];
    if (Array.isArray(row)) {

      result.push({
        category: category.replace(/:$/, ''),
        shares: row[1].trim(),
        percentage: row[2].trim(),
      });
    }
  }

  return result;
}

interface ShareholdingRecord {
  particulars: string;
  shares: string;
  percentage: string;
  header: boolean
}

function formatShareholdingTable(data: Record<string, [string, string, string]>): ShareholdingRecord[] {
  const records: ShareholdingRecord[] = [];
  let currentCategory: string | null = null;

  for (const [key, value] of Object.entries(data)) {
    if (isNaN(Number(key)) || !Array.isArray(value) || value.length !== 3) continue;

    const [particulars, shares, percentage] = value;
    const lowerCaseParticulars = (particulars || '').trim().toLowerCase();

    if (lowerCaseParticulars === 'caption') continue;

    if (particulars && !shares && !percentage) {
      currentCategory = particulars;
    } else if (!particulars && shares && percentage && currentCategory) {
      records.push({ particulars: currentCategory, shares, percentage, header: true });
    } else {
      records.push({ particulars, shares, percentage, header: false });
    }
  }

  return records;
}

interface ShareholderRecord {
  serial: string;
  name: string;
  shares: string;
  percentage: string;
}

function formatTopShareholders(data: Record<string, [string, string, string, string] | string>): ShareholderRecord[] {
  const shareholders: ShareholderRecord[] = [];

  for (const [key, value] of Object.entries(data)) {
    if (isNaN(Number(key)) || !Array.isArray(value) || value.length !== 4) continue;

    const [serial, name, shares, percentage] = value;
    shareholders.push({ serial, name, shares, percentage });
  }

  return shareholders;
}

const tabOptions = [
  { label: 'Summary', value: 'summary' },
  { label: 'Trend', value: 'trend' },
];

export interface TrendTabChartType {
  date: string;
  category: string;
  percentage: string;
}

const SummaryChart = () => {
  const chartRef = useRef<ChartJS<'doughnut'> | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<string>(tabOptions[0].value);
  const [isLoading, setIsLoading] = useState(true);
  const [holdingSummaries, setHoldingSummaries] = useState<HoldingSummary[]>([]);
  const [trendTabChart, setTrendTabChart] = useState<TrendTabChartType[]>([]);
  const [shareholdingDetails, setShareholdingDetails] = useState<ShareholdingRecord[]>([]);
  const [topPublicShareholders, setTopPublicShareholders] = useState<ShareholderRecord[]>([]);

  // Chart colors remain static
  const chartColors = useMemo(() => ['#622aff', '#ffa600', '#ff80cb', '#0fd6ff'], []);

  // Calculate total shares from holdingSummaries
  const totalShares = useMemo(() => {
    return holdingSummaries.reduce((acc, item) => acc + parseInt(item.shares.replace(/,/g, '')), 0);
  }, [holdingSummaries]);

  // Dynamically memoize doughnutData using holdingSummaries
  const doughnutData = useMemo<ChartData<'doughnut'>>(() => ({
    labels: holdingSummaries.map((item) => item.category),
    datasets: [
      {
        data: holdingSummaries.map((item) => parseInt(item.shares)),
        backgroundColor: chartColors,
        borderRadius: 4,
        spacing: 12,
        borderWidth: 0,
      },
    ],
  }), [holdingSummaries, chartColors]);

  const doughnutOptions: ChartOptions<'doughnut'> = {
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
    cutout: '85%',
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: 25 },
    transitions: {
      active: {
        animation: {
          duration: 500,
          easing: 'easeOutQuart',
        },
      },
    },
    animation: {
      duration: 300,
      easing: 'easeOutQuart',
    },
    onHover: (_, elements) => {
      if (elements.length > 0) {
        const newIndex = elements[0].index;
        if (newIndex !== hoveredIndex) {
          setHoveredIndex(newIndex);
        }
      }
    },
  };

  const centerTextPlugin: Plugin<'doughnut'> = {
    id: 'centerTextPlugin',
    beforeDatasetDraw(chart, args) {
      const { ctx } = chart;
      const dataset = chart.getDatasetMeta(args.index);
      const activeIndex = (chart.options.plugins as { centerTextPlugin?: { activeIndex: number | null } })?.centerTextPlugin?.activeIndex;

      if (activeIndex == null) return;

      const arc = dataset.data[activeIndex];
      if (!arc) return;

      ctx.save();

      const model = arc as ArcElement;
      const { startAngle, endAngle, outerRadius, innerRadius, x, y } = model;

      const activeOuterRadius = outerRadius + 8;
      const activeInnerRadius = innerRadius - 4;

      // Improved arc drawing with simulated border-radius and no double layer effect
      ctx.save();

      const midAngle = (startAngle + endAngle) / 2;
      const arcWidth = activeOuterRadius - activeInnerRadius;

      const offsetX = Math.cos(midAngle) * arcWidth * 0.5;
      const offsetY = Math.sin(midAngle) * arcWidth * 0.5;

      ctx.translate(x + offsetX, y + offsetY);
      ctx.beginPath();
      ctx.arc(0, 0, (activeOuterRadius + activeInnerRadius) / 2, startAngle, endAngle);
      ctx.lineTo(
        Math.cos(endAngle) * activeInnerRadius,
        Math.sin(endAngle) * activeInnerRadius
      );
      ctx.arc(0, 0, activeInnerRadius, endAngle, startAngle, true);
      ctx.closePath();

      ctx.shadowColor = chartColors[activeIndex];
      ctx.shadowBlur = 80;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.globalAlpha = 0.75;

      ctx.fillStyle = chartColors[activeIndex];
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.fill();
      ctx.restore();
    },
    afterDraw: (chart) => {
      const { ctx, chartArea } = chart;
      const pluginOpts = (chart.options.plugins as Record<string, unknown>)?.centerTextPlugin as { activeIndex: number | null };
      const activeIndex = pluginOpts?.activeIndex;

      if (!ctx || activeIndex === null) return;

      const width = chartArea.right - chartArea.left;
      const height = chartArea.bottom - chartArea.top;
      const centerX = chartArea.left + width / 2;
      const centerY = chartArea.top + height / 2;

      // Use memoized doughnutData for labels and values


      const label = doughnutData.labels && Array.isArray(doughnutData.labels) ? doughnutData.labels[activeIndex] : '';
      const dataset = doughnutData.datasets && doughnutData.datasets[0];
      const values = dataset && Array.isArray(dataset.data) ? dataset.data : [];
      const raw = values[activeIndex];
      const percent = `${(typeof raw === 'number' ? raw.toFixed(2) : String(raw))}%`;

      // Center text in the opposite quadrant of the arc's midpoint
      const meta = chart.getDatasetMeta(0).data[activeIndex];
      const arcModel = meta as ArcElement;
      const { startAngle, endAngle, outerRadius, innerRadius } = arcModel;
      const angle = startAngle + (endAngle - startAngle) / 2;
      const radius = (outerRadius + innerRadius) / 2;
      const offsetX = Math.cos(angle + Math.PI) * radius * 0.35;
      const offsetY = Math.sin(angle + Math.PI) * radius * 0.35;

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#3F3F3F';
      ctx.font = '400 18px DRL Circular Book';
      ctx.fillText(label as string, centerX + offsetX, centerY + offsetY - 10);
      ctx.font = '400 18px DRL Circular Book';
      ctx.font = '400 14px DRL Circular Book';
      ctx.fillText(`${totalShares.toLocaleString()}`, centerX + offsetX, centerY + offsetY + 10);
      ctx.restore();

      // In-arc % label
      const { x, y } = meta.tooltipPosition(true);

      ctx.save();
      ctx.font = '400 24px DRL Circular Book';
      ctx.fillStyle = chartColors[activeIndex];
      // ctx.shadowColor = colors[activeIndex];
      // ctx.shadowBlur = 15;
      ctx.textAlign = 'center';
      ctx.fillText(percent, (x + centerX) / 2, (y + centerY) / 2);
      ctx.restore();
    }
  };

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.update();
    }
  }, [hoveredIndex]);

  useEffect(() => {
    const fetchShareholdingData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(`jsonapi/node/shareholding_pattern`)}&baseUrl=${encodeURIComponent(IMAGE_BASE_URL)}`);
        const json = await response.json();

        const tableData = json.data[0].attributes.field_table_shareholding.value;
        const publicShareholderData = json.data[1].attributes.field_table_shareholding.value;

        setHoldingSummaries(extractGroupHoldings(tableData));
        const trendData = json.data
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .map((entry: { attributes: { field_table_shareholding: { value: any, caption?: string }, title: string } }) => {
            const table = entry.attributes.field_table_shareholding.value;
            const caption = table?.caption || entry.attributes.title;
            const groups = extractGroupHoldings(table);

            return groups.map(group => ({
              date: caption,
              category: group.category,
              percentage: group.percentage
            }));
          })
          .flat();

        setTrendTabChart(trendData);

        setTrendTabChart(trendData);
        // setTrendTabChart(extractGroupHoldings(tableData).map((element) => ({
        //   ...element, date: tableData?.caption
        // }))
        // )
        setShareholdingDetails(formatShareholdingTable(tableData));
        setTopPublicShareholders(formatTopShareholders(publicShareholderData));
      } catch (error) {
        console.error('Error fetching shareholding data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShareholdingData();
  }, []);

  const handleTabChange = (_event: React.SyntheticEvent, newTab: string) => {
    setActiveTab(newTab);
  };

  return (
    <Box className="Investor-sub-tabs">
      <TabContext value={activeTab}>
        <Box className="country-tab-wrap">
          <TabList className="country-tab-list" variant="scrollable" scrollButtons="auto" onChange={handleTabChange}>
            {tabOptions.map((tab, index) => (
              <Tab key={index} label={tab.label} value={tab.value} />
            ))}
          </TabList>
        </Box>

        <Box>
          <Grid container>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ minHeight: {sm: "350px", lg: "400px"}}}>
              {isLoading ? (
                <Skeleton variant="rectangular" width="100%" height="100%" sx={{ bgcolor: '#f0f0f0' }} />
              ) : activeTab === 'summary' ? (
                <Box sx={{ width: { xs: '100%', lg: "100%" }, height: "100%", maxHeight: { xs: 328, lg: 400 }, maxWidth: { xs: 328, lg: 400 }, position: 'relative', background: '#fff', aspectRatio: 1, borderRadius: '100%', boxShadow: '0px 0px 80px 0px #0000000F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Doughnut
                    ref={chartRef}
                    data={doughnutData}
                    options={
                      {
                        ...doughnutOptions,
                        plugins: { ...doughnutOptions.plugins, centerTextPlugin: { activeIndex: hoveredIndex } }
                      } as ChartOptions<'doughnut'>
                    }
                    plugins={[centerTextPlugin]}
                  />
                </Box>
              ) : (
                <Box sx={{ width: { xs: '100%', lg: "100%" }, height: "100%", maxHeight: { xs: 328, lg: 400 }, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <TrendTabChart list={trendTabChart} />
                </Box>
              )}
            </Grid>

            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
              <Typography variant="h4" className="h4 font-weight-400 text-global">
                Shareholder Summary
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead sx={{ borderBottom: "1px solid #EAEAEA", padding: "16px 0" }}>
                    <TableRow>
                      <TableCell sx={{ border: "none", padding: "16px 0" }}>Shareholders</TableCell>
                      <TableCell sx={{ border: "none", padding: "16px 0" }} align="center">No. of Shares</TableCell>
                      <TableCell sx={{ border: "none", padding: "16px 0" }} align="center">% of Shares</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {holdingSummaries.map((entry, index) => (
                      <TableRow key={index}>
                        <TableCell
                          sx={{
                            border: "none",
                            padding: "16px 0",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: chartColors[index] }} />
                          {entry.category}
                        </TableCell>
                        <TableCell sx={{ border: "none", padding: "16px 0" }} align="center">{entry.shares}</TableCell>
                        <TableCell sx={{ border: "none", padding: "16px 0" }} align="center">{entry.percentage}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </Box>
      </TabContext>

      <Box>
        <Typography variant="h4" className="h4 font-weight-400 text-global" mb={{ xs: 3, lg: 9 }} mt={{xs: 3, lg: 18}}>
          Detailed Breakdown
        </Typography>
        <TableContainer>
          <Table sx={{ border: "1px solid #BFBFBF", borderRadius: "8px" }}>
            <TableHead>
              <TableRow sx={{ background: "#F5F5F5" }}>
                <TableCell>
                  <ReddyTypography variant='B1'><strong>Particulars</strong></ReddyTypography></TableCell>
                <TableCell>
                  <ReddyTypography variant='B1'><strong>No. of Shares</strong></ReddyTypography></TableCell>
                <TableCell>
                  <ReddyTypography variant='B1'><strong>% of Shares</strong></ReddyTypography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {shareholdingDetails.slice(1).map((row, index) => (
                row.header ? (
                  <TableRow key={index} sx={{ background: "#E9F0EF" }}>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        {row.particulars}
                      </ReddyTypography>
                    </TableCell>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        <strong>{row.shares}</strong></ReddyTypography>
                    </TableCell>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        <strong>{row.percentage}</strong></ReddyTypography>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={index}>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        {row.particulars}</ReddyTypography>
                    </TableCell>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        {row.shares}</ReddyTypography>
                    </TableCell>
                    <TableCell>
                      <ReddyTypography variant='B3'>
                        {row.percentage}</ReddyTypography>
                    </TableCell>
                  </TableRow>
                )
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box sx={{ marginTop: "200px" }}>
        <Typography variant="h4" className="h4 font-weight-400 text-global" mb={{ xs: 3, lg: 9 }}>
          Top 10 Public Shareholders
        </Typography>
        <TableContainer>
          <Table sx={{ border: "1px solid #BFBFBF", borderRadius: "8px" }}>
            <TableHead>
              <TableRow sx={{ background: "#F5F5F5" }}>
                <TableCell><ReddyTypography variant='B1'><strong>Sr. No</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant='B1'><strong>Name of Shareholder</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant='B1'><strong>No. of Shares</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant='B1'><strong>% of Shares</strong></ReddyTypography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topPublicShareholders.slice(1).map((row, index) => (
                <TableRow key={index}>
                  <TableCell><ReddyTypography variant='B3'>{row.serial}</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant='B3'>{row.name}</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant='B3'>{row.shares}</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant='B3'>{row.percentage}</ReddyTypography></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default SummaryChart;
