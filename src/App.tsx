import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { DollarSign, TrendingUp, Zap, AlertTriangle, CheckCircle, Code, Database, Plus, Download, Settings, Bell, ArrowUpRight, Copy, Check, PlayCircle, Terminal, FileCode } from 'lucide-react';

const APICostOptimizer = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');
  const [simulationMode, setSimulationMode] = useState(true);
  const [showApiKey, setShowApiKey] = useState(false);
  const [copiedItem, setCopiedItem] = useState(null);

  // Simulated real-time data that would come from SDK
  const [liveMetrics, setLiveMetrics] = useState({
    todayCost: 24.32,
    weekCost: 129.96,
    monthCost: 542.18,
    callsToday: 14523,
    avgLatency: 1.8,
    cacheHitRate: 23
  });

  // Real API endpoint data (would come from your backend)
  const endpointData = [
    {
      endpoint: 'POST /api/v1/chat/completions',
      model: 'gpt-4-turbo',
      calls24h: 3420,
      cost24h: 68.40,
      avgTokens: 1200,
      p95Latency: 2.3,
      cacheHitRate: 12,
      errorRate: 0.2,
      topUser: 'user_8x9k2',
      pattern: 'High cost, low cache utilization',
      recommendation: 'Switch to GPT-4o-mini for 60% cost reduction'
    },
    {
      endpoint: 'POST /api/v1/embeddings',
      model: 'text-embedding-3-large',
      calls24h: 18900,
      cost24h: 3.78,
      avgTokens: 150,
      p95Latency: 0.4,
      cacheHitRate: 89,
      errorRate: 0.1,
      topUser: 'batch_job_1',
      pattern: 'Excellent caching, consider batching',
      recommendation: 'Batch size could go from 50 to 100'
    },
    {
      endpoint: 'POST /api/v1/analyze/sentiment',
      model: 'claude-3-5-sonnet',
      calls24h: 1240,
      cost24h: 18.60,
      avgTokens: 800,
      p95Latency: 1.9,
      cacheHitRate: 0,
      errorRate: 0.3,
      topUser: 'webhook_processor',
      pattern: 'No caching implemented',
      recommendation: 'Implement Redis caching - save $124/week'
    },
    {
      endpoint: 'POST /api/v1/summarize',
      model: 'gpt-3.5-turbo',
      calls24h: 5600,
      cost24h: 8.40,
      avgTokens: 500,
      p95Latency: 1.2,
      cacheHitRate: 45,
      errorRate: 0.5,
      topUser: 'content_pipeline',
      pattern: 'Medium usage, improvable',
      recommendation: 'Add prompt caching for system messages'
    }
  ];

  // Cost breakdown over time
  const costTimeseries = [
    { date: '2/10', total: 18.50, gpt4: 12.30, gpt35: 3.20, claude: 2.40, embeddings: 0.60 },
    { date: '2/11', total: 21.20, gpt4: 14.10, gpt35: 3.80, claude: 2.70, embeddings: 0.60 },
    { date: '2/12', total: 19.80, gpt4: 13.20, gpt35: 3.50, claude: 2.50, embeddings: 0.60 },
    { date: '2/13', total: 23.40, gpt4: 15.60, gpt35: 4.20, claude: 2.90, embeddings: 0.70 },
    { date: '2/14', total: 20.10, gpt4: 13.40, gpt35: 3.60, claude: 2.40, embeddings: 0.70 },
    { date: '2/15', total: 22.70, gpt4: 15.10, gpt35: 4.00, claude: 2.80, embeddings: 0.80 },
    { date: '2/16', total: 24.30, gpt4: 16.20, gpt35: 4.30, claude: 3.00, embeddings: 0.80 }
  ];

  // Optimization opportunities ranked by impact
  const optimizations = [
    {
      id: 1,
      priority: 'critical',
      title: 'Implement Response Caching',
      endpoint: 'POST /api/v1/analyze/sentiment',
      impact: 124.00,
      timeframe: 'week',
      effort: 'Low (2 hours)',
      description: 'Your sentiment analysis endpoint makes identical calls repeatedly. 78% of requests in the last 24h were duplicates.',
      metrics: {
        duplicateRate: 78,
        avgResponseTime: 1.9,
        callsPerDay: 1240
      },
      implementation: {
        strategy: 'Redis caching with 1-hour TTL',
        code: `import { createHash } from 'crypto';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

async function analyzeWithCache(text, userId) {
  // Create cache key from content hash
  const cacheKey = \`sentiment:\${createHash('sha256')
    .update(text)
    .digest('hex')}\`;
  
  // Check cache
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Call API
  const result = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    messages: [{ role: "user", content: text }]
  });
  
  // Cache for 1 hour
  await redis.setex(cacheKey, 3600, JSON.stringify(result));
  
  return result;
}`,
        dependencies: ['ioredis']
      }
    },
    {
      id: 2,
      priority: 'high',
      title: 'Switch to Cost-Effective Model',
      endpoint: 'POST /api/v1/chat/completions',
      impact: 41.04,
      timeframe: 'week',
      effort: 'Very Low (15 min)',
      description: 'Analysis shows GPT-4-turbo is overkill for 85% of your chat requests. GPT-4o-mini achieves similar quality at 60% lower cost.',
      metrics: {
        avgComplexity: 'Low-Medium',
        qualityDelta: '-2%',
        costReduction: 60
      },
      implementation: {
        strategy: 'Route by complexity',
        code: `// Intelligent model routing
function selectModel(prompt, context) {
  const complexity = analyzeComplexity(prompt);
  
  // Route based on need
  if (complexity < 0.3) {
    return 'gpt-4o-mini'; // 60% cheaper
  } else if (complexity < 0.7) {
    return 'gpt-4o'; // 30% cheaper
  } else {
    return 'gpt-4-turbo'; // Full power
  }
}

// Simple heuristic
function analyzeComplexity(prompt) {
  const indicators = {
    hasCode: /\`\`\`/.test(prompt),
    length: prompt.length,
    hasMultiStep: /step|then|after|next/i.test(prompt)
  };
  
  let score = 0;
  if (indicators.hasCode) score += 0.3;
  if (indicators.length > 2000) score += 0.3;
  if (indicators.hasMultiStep) score += 0.2;
  
  return score;
}`,
        dependencies: []
      }
    },
    {
      id: 3,
      priority: 'high',
      title: 'Batch Embedding Requests',
      endpoint: 'POST /api/v1/embeddings',
      impact: 22.68,
      timeframe: 'week',
      effort: 'Medium (4 hours)',
      description: 'You\'re making 18,900 individual embedding calls per day. Batching 100 items per request reduces API overhead by 60%.',
      metrics: {
        currentBatchSize: 1,
        optimalBatchSize: 100,
        latencyImprovement: 80
      },
      implementation: {
        strategy: 'Queue-based batching',
        code: `class EmbeddingBatcher {
  constructor() {
    this.queue = [];
    this.processing = false;
    this.batchSize = 100;
    this.flushInterval = 50; // ms
  }
  
  async embed(texts) {
    return new Promise((resolve) => {
      // Add to queue
      this.queue.push(...texts.map(text => ({
        text,
        resolve
      })));
      
      // Trigger processing
      this.scheduleFlush();
    });
  }
  
  scheduleFlush() {
    if (this.processing) return;
    
    setTimeout(() => this.flush(), this.flushInterval);
  }
  
  async flush() {
    if (this.queue.length === 0) return;
    
    this.processing = true;
    const batch = this.queue.splice(0, this.batchSize);
    
    // Single API call for all
    const embeddings = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: batch.map(item => item.text)
    });
    
    // Resolve all promises
    batch.forEach((item, i) => {
      item.resolve(embeddings.data[i]);
    });
    
    this.processing = false;
    if (this.queue.length > 0) {
      this.scheduleFlush();
    }
  }
}

const batcher = new EmbeddingBatcher();
export default batcher;`,
        dependencies: []
      }
    },
    {
      id: 4,
      priority: 'medium',
      title: 'Enable Prompt Caching',
      endpoint: 'POST /api/v1/summarize',
      impact: 16.80,
      timeframe: 'week',
      effort: 'Low (1 hour)',
      description: 'Your summarization endpoint uses the same system prompt for every request. Anthropic\'s prompt caching can reduce costs by 90% for cached tokens.',
      metrics: {
        systemPromptTokens: 450,
        cacheablePercentage: 90,
        savingsPerRequest: 0.003
      },
      implementation: {
        strategy: 'Anthropic prompt caching',
        code: `const response = await anthropic.messages.create({
  model: "claude-3-5-sonnet-20241022",
  max_tokens: 1024,
  system: [
    {
      type: "text",
      text: SYSTEM_PROMPT, // Your large system prompt
      cache_control: { type: "ephemeral" }
    }
  ],
  messages: [
    { role: "user", content: userContent }
  ]
});

// First request: Full cost
// Subsequent requests: 90% discount on system prompt tokens`,
        dependencies: ['@anthropic-ai/sdk']
      }
    }
  ];

  const totalPotentialSavings = optimizations.reduce((sum, opt) => sum + opt.impact, 0);

  // Copy to clipboard helper
  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Real-time metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-sm font-medium">Today's Cost</span>
            <DollarSign className="w-5 h-5 text-blue-200" />
          </div>
          <p className="text-3xl font-bold">${liveMetrics.todayCost}</p>
          <p className="text-blue-100 text-sm mt-1">{liveMetrics.callsToday.toLocaleString()} API calls</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100 text-sm font-medium">Potential Savings</span>
            <TrendingUp className="w-5 h-5 text-green-200" />
          </div>
          <p className="text-3xl font-bold">${totalPotentialSavings.toFixed(0)}</p>
          <p className="text-green-100 text-sm mt-1">per week identified</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-100 text-sm font-medium">Cache Hit Rate</span>
            <Zap className="w-5 h-5 text-purple-200" />
          </div>
          <p className="text-3xl font-bold">{liveMetrics.cacheHitRate}%</p>
          <p className="text-purple-100 text-sm mt-1">77% improvement possible</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-orange-100 text-sm font-medium">Avg Latency</span>
            <AlertTriangle className="w-5 h-5 text-orange-200" />
          </div>
          <p className="text-3xl font-bold">{liveMetrics.avgLatency}s</p>
          <p className="text-orange-100 text-sm mt-1">P95: 3.2s</p>
        </div>
      </div>

      {/* Cost trend chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Cost Breakdown (Last 7 Days)</h3>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">Export CSV</button>
            <button className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={costTimeseries}>
            <defs>
              <linearGradient id="colorGpt4" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorGpt35" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="gpt4" stackId="1" stroke="#3b82f6" fillOpacity={1} fill="url(#colorGpt4)" name="GPT-4" />
            <Area type="monotone" dataKey="claude" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} name="Claude" />
            <Area type="monotone" dataKey="gpt35" stackId="1" stroke="#10b981" fillOpacity={1} fill="url(#colorGpt35)" name="GPT-3.5" />
            <Area type="monotone" dataKey="embeddings" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} name="Embeddings" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Top endpoints by cost */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Endpoint Performance (Last 24h)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Endpoint</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Calls</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Cache Hit</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">P95 Latency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recommendation</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {endpointData.map((endpoint, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="text-sm font-mono font-medium text-gray-900">{endpoint.endpoint}</div>
                    <div className="text-xs text-gray-500">{endpoint.pattern}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{endpoint.model}</td>
                  <td className="px-6 py-4 text-sm text-right font-medium text-gray-900">{endpoint.calls24h.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-right">
                    <span className="font-bold text-gray-900">${endpoint.cost24h.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      endpoint.cacheHitRate >= 70 ? 'bg-green-100 text-green-800' :
                      endpoint.cacheHitRate >= 40 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {endpoint.cacheHitRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-600">{endpoint.p95Latency}s</td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer flex items-center">
                      {endpoint.recommendation}
                      <ArrowUpRight className="w-3 h-3 ml-1" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderOptimizations = () => (
    <div className="space-y-6">
      {/* Summary card */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              ${totalPotentialSavings.toFixed(2)} Weekly Savings Available
            </h3>
            <p className="text-gray-600">
              {optimizations.length} optimization opportunities identified based on your actual usage patterns
            </p>
          </div>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Optimization cards */}
      {optimizations.map((opt) => (
        <div key={opt.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className={`mt-1 p-2 rounded-lg ${
                  opt.priority === 'critical' ? 'bg-red-100' :
                  opt.priority === 'high' ? 'bg-orange-100' :
                  'bg-yellow-100'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    opt.priority === 'critical' ? 'text-red-600' :
                    opt.priority === 'high' ? 'text-orange-600' :
                    'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-xl font-semibold text-gray-900">{opt.title}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      opt.priority === 'critical' ? 'bg-red-100 text-red-700' :
                      opt.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {opt.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-mono">{opt.endpoint}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-600">${opt.impact.toFixed(2)}</p>
                <p className="text-sm text-gray-500">per {opt.timeframe}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-4">{opt.description}</p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
              {Object.entries(opt.metrics).map(([key, value]) => (
                <div key={key}>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {typeof value === 'number' && key.includes('Rate') ? `${value}%` : value}
                  </p>
                </div>
              ))}
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Implementation Effort</p>
                <p className="text-lg font-semibold text-gray-900">{opt.effort}</p>
              </div>
            </div>

            {/* Implementation */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="font-semibold text-gray-900">Implementation Strategy: {opt.implementation.strategy}</h5>
                <button
                  onClick={() => copyToClipboard(opt.implementation.code, `code-${opt.id}`)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                  title="Copy code"
                >
                  {copiedItem === `code-${opt.id}` ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-600" />
                  )}
                </button>
              </div>
              
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-gray-100">
                  <code>{opt.implementation.code}</code>
                </pre>
              </div>

              {opt.implementation.dependencies.length > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Terminal className="w-4 h-4" />
                  <span>Dependencies:</span>
                  <code className="bg-gray-100 px-2 py-1 rounded">
                    npm install {opt.implementation.dependencies.join(' ')}
                  </code>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-3 mt-6 pt-6 border-t border-gray-200">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center space-x-2">
                <PlayCircle className="w-4 h-4" />
                <span>Test in Sandbox</span>
              </button>
              <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center justify-center space-x-2">
                <FileCode className="w-4 h-4" />
                <span>Generate PR</span>
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                <Bell className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderIntegration = () => {
    const installCmd = 'npm install @apicost/sdk';
    const quickstartCode = `import { CostTracker } from '@apicost/sdk';

// Initialize once in your app
const tracker = new CostTracker({
  apiKey: process.env.APICOST_API_KEY,
  environment: 'production'
});

// Wrap your LLM calls
const response = await tracker.track({
  provider: 'openai',
  endpoint: '/api/chat/completions',
  metadata: { userId: req.user.id }
}, async () => {
  return await openai.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [{ role: "user", content: prompt }]
  });
});

// That's it! Data flows to your dashboard automatically`;

    const envSetup = `# .env
APICOST_API_KEY=apk_live_xxxxxxxxxxxx

# Optional: Enable caching
APICOST_REDIS_URL=redis://localhost:6379
APICOST_CACHE_ENABLED=true`;

    return (
      <div className="space-y-6">
        {/* Quick start */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Start (5 minutes)</h3>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">1. Install the SDK</label>
                <button
                  onClick={() => copyToClipboard(installCmd, 'install')}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                >
                  {copiedItem === 'install' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>Copy</span>
                </button>
              </div>
              <div className="bg-gray-900 rounded-lg p-4">
                <code className="text-sm text-gray-100">{installCmd}</code>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">2. Get your API key</label>
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {showApiKey ? 'Hide' : 'Show'}
                </button>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                {showApiKey ? (
                  <div className="flex items-center justify-between">
                    <code className="text-sm font-mono">apk_live_sk_1234567890abcdef</code>
                    <button
                      onClick={() => copyToClipboard('apk_live_sk_1234567890abcdef', 'apikey')}
                      className="p-2 hover:bg-white rounded"
                    >
                      {copiedItem === 'apikey' ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">Click "Show" to reveal your API key</p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">3. Wrap your API calls</label>
                <button
                  onClick={() => copyToClipboard(quickstartCode, 'quickstart')}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                >
                  {copiedItem === 'quickstart' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>Copy</span>
                </button>
              </div>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-gray-100"><code>{quickstartCode}</code></pre>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">4. Configure environment</label>
                <button
                  onClick={() => copyToClipboard(envSetup, 'env')}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                >
                  {copiedItem === 'env' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>Copy</span>
                </button>
              </div>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-gray-100"><code>{envSetup}</code></pre>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">That's it!</p>
                <p className="text-sm text-green-700 mt-1">
                  Your API costs are now being tracked. Data will appear in your dashboard within 60 seconds.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Supported providers */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Supported Providers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'OpenAI', 'Anthropic', 'Google AI', 'Cohere',
              'Together AI', 'Groq', 'Replicate', 'Hugging Face',
              'Azure OpenAI', 'AWS Bedrock', 'Mistral AI', 'Perplexity'
            ].map(provider => (
              <div key={provider} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">{provider}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">What You Get</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Real-time Cost Tracking', desc: 'See costs per endpoint, user, and model in real-time' },
              { title: 'Smart Caching', desc: 'Automatic Redis integration to cache duplicate requests' },
              { title: 'Model Recommendations', desc: 'AI suggests cheaper models without quality loss' },
              { title: 'Batch Processing', desc: 'Auto-batch requests to reduce API overhead' },
              { title: 'Prompt Caching', desc: 'Leverage provider caching features automatically' },
              { title: 'Cost Alerts', desc: 'Get notified when costs spike unexpectedly' },
              { title: 'Usage Analytics', desc: 'Understand patterns by user, time, and endpoint' },
              { title: 'Team Management', desc: 'Set budgets and quotas per team member' }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">{feature.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing preview */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-2xl font-bold mb-2">Pricing</h3>
          <p className="text-blue-100 mb-6">Pay only for what you use. No hidden fees.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <p className="text-sm text-blue-100">Free Tier</p>
              <p className="text-3xl font-bold my-2">$0</p>
              <p className="text-sm text-blue-100">Up to 100k API calls/month</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <p className="text-sm text-blue-100">Pro</p>
              <p className="text-3xl font-bold my-2">$29</p>
              <p className="text-sm text-blue-100">Up to 1M API calls/month</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <p className="text-sm text-blue-100">Enterprise</p>
              <p className="text-3xl font-bold my-2">Custom</p>
              <p className="text-sm text-blue-100">Unlimited + priority support</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">API Cost Optimizer</h1>
              <p className="text-blue-100">Stop overpaying for LLM APIs. Track, analyze, and optimize in real-time.</p>
            </div>
            <div className="flex items-center space-x-4">
              {simulationMode && (
                <div className="bg-yellow-500/20 border border-yellow-300 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <PlayCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Demo Mode</span>
                </div>
              )}
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-white/20 backdrop-blur text-white px-4 py-2 rounded-lg border border-white/30 cursor-pointer"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1">
            {[
              { id: 'overview', label: 'Overview', icon: Database },
              { id: 'optimizations', label: 'Optimizations', icon: Zap },
              { id: 'integration', label: 'Integration', icon: Code }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition flex items-center space-x-2 border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'optimizations' && renderOptimizations()}
        {activeTab === 'integration' && renderIntegration()}
      </div>
    </div>
  );
};

export default APICostOptimizer;