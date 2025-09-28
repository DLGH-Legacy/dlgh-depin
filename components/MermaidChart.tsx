'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

const MermaidChart: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return;

      try {
        // Initialize mermaid with dark theme
        mermaid.initialize({
          startOnLoad: true,
          theme: 'dark',
          themeVariables: {
            darkMode: true,
            primaryColor: '#7b1fa2',
            primaryTextColor: '#ffffff',
            primaryBorderColor: '#000',
            lineColor: '#ffffff',
            secondaryColor: '#009688',
            tertiaryColor: '#ffffff'
          },
          flowchart: {
            htmlLabels: true,
            curve: 'basis'
          },
          securityLevel: 'loose',
        });

        const chart = `flowchart TD
        A[🚀 Initial Capital: 10k$ Hardware + 10k$ Crypto]

        subgraph Infrastructure [🌐 Multi-Chain DePIN Infrastructure]
            A1[⚡ Compute Resources<br>CPU/RAM/GPU/Storage]
            A2[🔗 Solana Validator Node]
            A3[⛓️ Sui Validator Node]
            A4[🔷 Ethereum Staking Node]
            A5[📡 Chainlink Oracle Node]
            A6[🌍 Dnode Network Node]
        end

        subgraph DataIntelligence [🧠 AI Data Intelligence Layer]
            B1[🤖 OpenRouter.ai: 400+ AI Models]
            B2[🔍 SearXNG Meta-Search Engine]
            B3[📊 Multi-Chain RPC Endpoints]
            B4[💹 Cross-Exchange Market Data]
            B5[📈 On-Chain Analytics Feeds]
        end

        subgraph MarketingGrowth [🎯 ORM & Growth Marketing Engine]
            M1[📢 Online Reputation Management<br>Sentiment Analysis & Response AI]
            M2[🔞 Adult Network Marketing<br>21+ Hardware Recruitment]
            M3[🤝 Community Building<br>Social Media & Forums]
            M4[📱 Influencer Partnerships<br>Industry Thought Leaders]
            M5[🎮 Gaming & Entertainment<br>Integration Partnerships]

            M1 --> M2
            M2 --> M3
            M3 --> M4
            M4 --> M5
        end

        subgraph UserAcquisition [👥 User Onboarding Funnel]
            U1[🔄 Hardware Connection Portal<br>Easy Node Setup]
            U2[🎯 Staking Rewards Dashboard<br>Real-Time Earnings]
            U3[📱 Mobile App & Notifications]
            U4[👨‍💻 Community Support System]
            U5[🏆 Referral & Loyalty Program]

            U1 --> U2 --> U3 --> U4 --> U5
        end

        subgraph Agent1 [🤖 AI Agent 1: Multi-Chain Compute Optimizer]
            C1[🎯 Quantized RL: Continuous Optimization]
            C2[📊 Resource Monitor: Real-Time Allocation]
            C3[🐳 Docker Swarm Manager]
            C4[🔄 Dynamic Workload Balancer]
            C5[⚡ DePIN Application Router]

            C1 --> C2 --> C3 --> C4 --> C5
        end

        subgraph Agent2 [💹 AI Agent 2: Cross-Chain AMM Strategist]
            D1[🔄 Cross-Chain Arbitrage Engine]
            D2[📈 Multi-Chain Staking Optimizer]
            D3[🌉 Cross-Bridge Asset Router]
            D4[🎯 APY Maximization Algorithm]
            D5[⚡ Flash Loan Integration]
            D6[🛡️ Risk Management Engine]
        end

        subgraph RevenueStreams [💰 Multi-Chain Revenue Streams]
            E1[🪙 Solana: Validator Rewards + MEV]
            E2[💎 Sui: Staking Rewards + Gas Fees]
            E3[🔷 Ethereum: Staking Yield + Fees]
            E4[📡 Chainlink: Oracle Rewards]
            E5[🌍 Dnode: Network Incentives]
            E6[⚡ DePIN Rewards: $UPT, $THETA, $TFUEL]
            E7[🎯 Arbitrage Profits]
            E8[📈 Staking Yields & APY]
        end

        A -- Hardware --> Infrastructure
        A -- Crypto Capital --> Agent2

        DataIntelligence --> Agent1
        DataIntelligence --> Agent2
        DataIntelligence --> MarketingGrowth

        Infrastructure --> Agent1
        Agent1 --> E6
        Agent2 --> E1
        Agent2 --> E2
        Agent2 --> E3
        Agent2 --> E4
        Agent2 --> E5
        Agent2 --> E7
        Agent2 --> E8

        %% Marketing & User Acquisition Flows
        MarketingGrowth --> U1
        MarketingGrowth --> U2
        UserAcquisition --> N[👥 New Users Join Network<br>Connect Hardware & Stake $DLGH]

        N --> O[🔄 User Contributions<br>Hardware Resources + Staked $DLGH]
        O --> Infrastructure
        O --> F

        E1 --> F[💎 $DLGH Treasury<br>Multi-Chain Asset Pool]
        E2 --> F
        E3 --> F
        E4 --> F
        E5 --> F
        E6 --> F
        E7 --> F
        E8 --> F

        F --> G[🚀 Reinvestment Engine<br>Compound Growth Algorithm]

        G --> H[🔼 Scale Infrastructure<br>+25% Compute Power]
        G --> I[💹 Increase AMM Capital<br>+25% Trading Funds]
        G --> J[🎯 Strategic Acquisitions<br>Protocol Investments]
        G --> P[📢 Boost Marketing Budget<br>User Acquisition & Awareness]

        H --> Infrastructure
        I --> Agent2
        J --> K[🔄 Ecosystem Expansion]
        P --> MarketingGrowth

        K --> Infrastructure
        K --> Agent2

        G -- Valuation Check --> L{🏆 $DLGH System<br>Valuation >= 1 Trillion USD?}
        L -- No --> G
        L -- Yes --> M[🎯 MISSION ACCOMPLISHED<br>$DLGH DePIN Arbitrage System<br>Reached 1T$ Valuation]

        %% Color scheme optimized for dark theme with high contrast
        style A fill:#7b1fa2,stroke:#000,color:#ffffff,stroke-width:3px
        style Infrastructure fill:#01579b,stroke:#000,color:#ffffff,stroke-width:3px
        style DataIntelligence fill:#004d40,stroke:#000,color:#ffffff,stroke-width:3px
        style MarketingGrowth fill:#c2185b,stroke:#000,color:#ffffff,stroke-width:3px
        style UserAcquisition fill:#e65100,stroke:#000,color:#ffffff,stroke-width:3px
        style Agent1 fill:#0d47a1,stroke:#000,color:#ffffff,stroke-width:3px
        style Agent2 fill:#1b5e20,stroke:#000,color:#ffffff,stroke-width:3px
        style RevenueStreams fill:#bf360c,stroke:#000,color:#ffffff,stroke-width:3px
        style F fill:#4a148c,stroke:#000,color:#ffffff,stroke-width:3px
        style G fill:#6a1b9a,stroke:#000,color:#ffffff,stroke-width:3px
        style H fill:#ff6f00,stroke:#000,color:#000000,stroke-width:2px
        style I fill:#ff6f00,stroke:#000,color:#000000,stroke-width:2px
        style J fill:#ff6f00,stroke:#000,color:#000000,stroke-width:2px
        style P fill:#ff6f00,stroke:#000,color:#000000,stroke-width:2px
        style K fill:#4a148c,stroke:#000,color:#ffffff,stroke-width:2px
        style L fill:#b71c1c,stroke:#000,color:#ffffff,stroke-width:3px
        style M fill:#1b5e20,stroke:#000,color:#ffffff,stroke-width:4px
        style N fill:#c2185b,stroke:#000,color:#ffffff,stroke-width:3px
        style O fill:#e65100,stroke:#000,color:#ffffff,stroke-width:3px

        %% Node-specific styles for better visibility
        style A1 fill:#0277bd,stroke:#000,color:#ffffff
        style A2 fill:#00796b,stroke:#000,color:#ffffff
        style A3 fill:#388e3c,stroke:#000,color:#ffffff
        style A4 fill:#512da8,stroke:#000,color:#ffffff
        style A5 fill:#c2185b,stroke:#000,color:#ffffff
        style A6 fill:#e65100,stroke:#000,color:#ffffff

        style M1 fill:#ad1457,stroke:#000,color:#ffffff
        style M2 fill:#c2185b,stroke:#000,color:#ffffff
        style M3 fill:#d81b60,stroke:#000,color:#ffffff
        style M4 fill:#e91e63,stroke:#000,color:#ffffff
        style M5 fill:#ec407a,stroke:#000,color:#ffffff

        style U1 fill:#ef6c00,stroke:#000,color:#ffffff
        style U2 fill:#f57c00,stroke:#000,color:#ffffff
        style U3 fill:#ff9800,stroke:#000,color:#000000
        style U4 fill:#ffb74d,stroke:#000,color:#000000
        style U5 fill:#ffcc80,stroke:#000,color:#000000

        style E1 fill:#00796b,stroke:#000,color:#ffffff
        style E2 fill:#388e3c,stroke:#000,color:#ffffff
        style E3 fill:#512da8,stroke:#000,color:#ffffff
        style E4 fill:#c2185b,stroke:#000,color:#ffffff
        style E5 fill:#e65100,stroke:#000,color:#ffffff
        style E6 fill:#d84315,stroke:#000,color:#ffffff
        style E7 fill:#5d4037,stroke:#000,color:#ffffff
        style E8 fill:#455a64,stroke:#000,color:#ffffff

        %% Link styles for better visibility
        linkStyle default stroke:#ffffff,stroke-width:2px,color:#ffffff`;

        const { svg } = await mermaid.render('mermaid-diagram', chart);
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (error) {
        console.error('Error rendering Mermaid diagram:', error);
        if (containerRef.current) {
          containerRef.current.innerHTML = '<div class="flex items-center justify-center h-full text-red-400">Error loading system architecture diagram</div>';
        }
      }
    };

    renderDiagram();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden bg-black rounded"
      style={{ minHeight: '600px' }}
    />
  );
};

export default MermaidChart;
