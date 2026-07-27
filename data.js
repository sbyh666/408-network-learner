// 408计算机网络知识点数据库 - 完整版
// 216张卡片，覆盖408考纲全部知识点
// 类型: concept(概念) / formula(公式) / compare(对比) / process(流程) / calc(计算)

const CHAPTERS = [
  {
    "id": "ch1",
    "name": "计算机网络体系结构",
    "icon": "📘",
    "color": "#6C5CE7"
  },
  {
    "id": "ch2",
    "name": "物理层",
    "icon": "⚡",
    "color": "#00CEC9"
  },
  {
    "id": "ch3",
    "name": "数据链路层",
    "icon": "🔗",
    "color": "#FF6B6B"
  },
  {
    "id": "ch4",
    "name": "网络层",
    "icon": "🌐",
    "color": "#FECA57"
  },
  {
    "id": "ch5",
    "name": "传输层",
    "icon": "🚀",
    "color": "#00B894"
  },
  {
    "id": "ch6",
    "name": "应用层",
    "icon": "🧩",
    "color": "#E17055"
  }
];

const TYPE_LABELS = {
  "concept": "概念",
  "formula": "公式",
  "compare": "对比",
  "process": "流程",
  "calc": "计算"
};

const TYPE_COLORS = {
  "concept": "#6C5CE7",
  "formula": "#00CEC9",
  "compare": "#FF6B6B",
  "process": "#FECA57",
  "calc": "#00B894"
};

const KNOWLEDGE_DATA = [
  {
    "id": "ch1_001",
    "chapter": "ch1",
    "type": "concept",
    "question": "计算机网络的定义",
    "answer": "<strong>计算机网络</strong>是将地理位置不同的、具有独立功能的多台计算机及其外部设备，通过通信线路和通信设备连接起来，在网络操作系统、网络管理软件及网络通信协议的管理和协调下，实现资源共享和信息传递的计算机系统。<br><br><strong>核心要素：</strong><br>• 至少两台具有独立功能的计算机<br>• 通过通信介质（有线/无线）连接<br>• 遵循共同的网络协议<br>• 以资源共享和信息传递为目的",
    "context": "大纲：计算机网络的概念"
  },
  {
    "id": "ch1_002",
    "chapter": "ch1",
    "type": "concept",
    "question": "计算机网络的组成",
    "answer": "<strong>从组成部分看：</strong><br>• <strong>硬件</strong>：主机（端系统）、通信链路（光纤/铜缆）、交换设备（路由器/交换机）、网卡<br>• <strong>软件</strong>：网络操作系统、网络管理软件、通信软件、应用软件<br>• <strong>协议</strong>：计算机网络的核心，规定数据交换规则<br><br><strong>从工作方式看：</strong><br>• <strong>边缘部分</strong>：所有主机（端系统），用户直接使用（C/S方式、P2P方式）<br>• <strong>核心部分</strong>：大量网络和路由器，为边缘部分提供连通性和交换服务",
    "context": "大纲：计算机网络的组成"
  },
  {
    "id": "ch1_003",
    "chapter": "ch1",
    "type": "concept",
    "question": "计算机网络的功能",
    "answer": "<strong>1. 数据通信</strong>（最基本功能）：实现计算机之间的信息传输<br><br><strong>2. 资源共享：</strong><br>• 硬件共享：打印机、存储设备等<br>• 软件共享：共享软件、数据库等<br>• 数据共享：数据库、文件等<br><br><strong>3. 分布式处理</strong>：将大任务分配到多台计算机协同处理（如MapReduce）<br><br><strong>4. 提高可靠性</strong>：通过冗余设计，某台故障时其他可替代<br><br><strong>5. 负载均衡</strong>：将工作负载分散到多台计算机",
    "context": "大纲：计算机网络的功能"
  },
  {
    "id": "ch1_004",
    "chapter": "ch1",
    "type": "concept",
    "question": "计算机网络的分类",
    "answer": "<strong>按覆盖范围：</strong><br>• <strong>PAN</strong>（个人区域网）：约1m，如蓝牙<br>• <strong>LAN</strong>（局域网）：约10m~几km，如以太网<br>• <strong>MAN</strong>（城域网）：约5~50km<br>• <strong>WAN</strong>（广域网）：几十~几千km，如Internet<br><br><strong>按拓扑结构：</strong>总线型、星型、环型、网状型、树型<br><br><strong>按传输技术：</strong><br>• 广播式网络：所有节点共享通信信道<br>• 点对点式网络：每条线路连接一对计算机<br><br><strong>按使用者：</strong>公用网（公众网）、专用网（军网、银行网等）",
    "context": "大纲：计算机网络的分类"
  },
  {
    "id": "ch1_005",
    "chapter": "ch1",
    "type": "concept",
    "question": "网络拓扑结构",
    "answer": "<strong>总线型：</strong>所有设备连到总线。优点：简单易扩展；缺点：总线故障影响全网<br><br><strong>星型：</strong>所有设备连到中心节点。优点：易管理，单点故障不影响其他；缺点：中心故障全网瘫痪<br><br><strong>环型：</strong>设备首尾相连。优点：无冲突；缺点：单点故障可能影响全网<br><br><strong>网状型：</strong>设备间多条路径。优点：可靠性高；缺点：成本高。常用于广域网核心<br><br><strong>树型：</strong>层次结构，总线型扩展。优点：易扩展、分级管理",
    "context": "大纲：网络拓扑结构"
  },
  {
    "id": "ch1_006",
    "chapter": "ch1",
    "type": "concept",
    "question": "电路交换原理与特点",
    "answer": "<strong>电路交换</strong>在通信前建立专用物理通路，通信期间独占该通路，结束后释放。<br><br><strong>三阶段：</strong><br>1. <strong>建立连接</strong>（呼叫/电路建立）<br>2. <strong>数据传输</strong>（独占信道）<br>3. <strong>释放连接</strong>（电路释放）<br><br><strong>优点：</strong>时延小、速率恒定、无冲突、质量有保证<br><br><strong>缺点：</strong>线路利用率低、建立连接有时延、不灵活<br><br><strong>典型应用：</strong>传统电话网络",
    "context": "大纲：电路交换"
  },
  {
    "id": "ch1_007",
    "chapter": "ch1",
    "type": "concept",
    "question": "报文交换原理与特点",
    "answer": "<strong>报文交换</strong>以报文为单位，发送方将整个报文发给相邻节点，节点收到完整报文后存储转发到下一节点。<br><br><strong>特点：</strong><br>• <strong>存储转发</strong>：每节点接收完整报文后才转发<br>• <strong>无连接建立</strong>：不需预先建立连接<br>• <strong>动态路由</strong>：每节点可根据网络状况选路径<br><br><strong>优点：</strong>线路利用率高、可速率转换、可多目的地发送<br><br><strong>缺点：</strong>时延大（每节点存转整个报文）、需大缓存、不适合实时通信",
    "context": "大纲：报文交换"
  },
  {
    "id": "ch1_008",
    "chapter": "ch1",
    "type": "concept",
    "question": "分组交换原理与特点",
    "answer": "<strong>分组交换</strong>将报文分割成较小的分组(Packet)，每个加首部后独立传输，到达后按序组装。<br><br><strong>与报文交换的区别：</strong><br>• 分组长度固定且短，减少存储转发时延<br>• 每分组独立选路，灵活性更高<br>• 缓冲区管理更容易<br><br><strong>优点：</strong>高效（动态分配带宽）、灵活（独立选路）、迅速（不需先建连接）、可靠<br><br><strong>缺点：</strong>首部开销、分组可能乱序、可能丢失和重复<br><br><strong>两种方式：</strong>数据报方式和虚电路方式",
    "context": "大纲：分组交换"
  },
  {
    "id": "ch1_009",
    "chapter": "ch1",
    "type": "compare",
    "question": "数据报方式与虚电路方式的对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>数据报</th><th>虚电路</th></tr>\n<tr><td>连接建立</td><td>不需要</td><td>需要先建立逻辑连接</td></tr>\n<tr><td>目的地址</td><td>每分组含完整目的地址</td><td>仅建立时使用，之后用虚电路号</td></tr>\n<tr><td>路由选择</td><td>每分组独立选路</td><td>建立时确定，所有分组同路径</td></tr>\n<tr><td>分组顺序</td><td>可能乱序到达</td><td>按序到达</td></tr>\n<tr><td>可靠性</td><td>节点故障可绕开</td><td>节点故障则虚电路失效</td></tr>\n<tr><td>适用场景</td><td>突发性通信</td><td>长时间大批量传输</td></tr></table>",
    "context": "大纲：数据报和虚电路"
  },
  {
    "id": "ch1_010",
    "chapter": "ch1",
    "type": "formula",
    "question": "带宽的概念与计算",
    "answer": "<strong>带宽(Bandwidth)</strong>有两种含义：<br><br><strong>1. 模拟信号中的带宽：</strong>信号频率范围，单位Hz。如电话信号带宽300Hz~3400Hz<br><br><strong>2. 计算机网络中的带宽：</strong>网络通信线路传送数据的最高速率，即<strong>数据率/比特率</strong><br><br><strong>单位换算：</strong><br>• 1Kbps = 10³bps, 1Mbps = 10⁶bps, 1Gbps = 10⁹bps<br>• 注意与存储单位区分：1KB = 2¹⁰B = 1024B<br><br><strong>例题：</strong>某链路带宽10Mbps，表示每秒最多传输10×10⁶个比特",
    "context": "大纲：带宽"
  },
  {
    "id": "ch1_011",
    "chapter": "ch1",
    "type": "formula",
    "question": "时延的四个组成部分",
    "answer": "<strong>总时延 = 发送时延 + 传播时延 + 处理时延 + 排队时延</strong><br><br><strong>1. 发送时延</strong> = 数据帧长度(b) / 发送速率(bps)<br>从发送第一比特到最后一比特的时间，与信道长度无关<br><br><strong>2. 传播时延</strong> = 信道长度(m) / 电磁波传播速率(m/s)<br>铜线≈2.3×10⁸m/s，光纤≈2.0×10⁸m/s<br><br><strong>3. 处理时延</strong>：主机或路由器处理分组的时间（分析首部、差错检验等）<br><br><strong>4. 排队时延</strong>：分组在路由器缓存中排队等待的时间<br><br><strong>注意：</strong>发送时延与传播时延本质不同，前者与数据量和发送速率有关，后者与信道长度有关",
    "context": "大纲：时延"
  },
  {
    "id": "ch1_012",
    "chapter": "ch1",
    "type": "formula",
    "question": "RTT与端到端时延计算",
    "answer": "<strong>往返时间RTT(Round-Trip Time)：</strong>从发送数据到收到确认的时间<br><code>RTT = 传播时延×2 + 末端处理时间</code><br><br><strong>时延带宽积：</strong><br><code>时延带宽积 = 传播时延 × 带宽</code><br>含义：正在传播中的比特数，即\"以比特为单位的链路长度\"<br><br><strong>有效数据率 = 数据长度 / (发送时延 + RTT)</strong><br><br><strong>例题：</strong>链路带宽1Mbps，传播时延5ms，发送1000B：<br>• 发送时延 = 8000/10⁶ = 8ms<br>• 时延带宽积 = 5ms × 1Mbps = 5000bit<br>• RTT = 10ms",
    "context": "大纲：RTT、时延带宽积"
  },
  {
    "id": "ch1_013",
    "chapter": "ch1",
    "type": "formula",
    "question": "吞吐量与网络利用率",
    "answer": "<strong>吞吐量(Throughput)：</strong>单位时间内通过网络的实际数据量<br>• 受带宽限制：吞吐量 ≤ 带宽<br>• 多段链路：吞吐量 = min(各段带宽)<br><br><strong>网络利用率公式：</strong><br><code>D = D₀ / (1 - U)</code><br>D₀=空闲时延，U=利用率(0~1)，D=当前时延<br><br><strong>关键结论：</strong><br>• 利用率越高，时延增长越快（非线性）<br>• U→1时，D→∞（时延急剧增大）<br>• 信道利用率通常不超过50%为宜<br><br><strong>例题：</strong>若D₀=1ms，U=0.5，则D=1/(1-0.5)=2ms",
    "context": "大纲：吞吐量、利用率"
  },
  {
    "id": "ch1_014",
    "chapter": "ch1",
    "type": "concept",
    "question": "OSI七层模型概述",
    "answer": "<strong>OSI(开放系统互连)参考模型</strong>由ISO于1984年制定，分为7层：<br><br>\n7. <strong>应用层</strong>：用户与网络的接口<br>\n6. <strong>表示层</strong>：数据表示、加密、压缩<br>\n5. <strong>会话层</strong>：建立/管理/终止会话<br>\n4. <strong>传输层</strong>：端到端可靠数据传输<br>\n3. <strong>网络层</strong>：路由选择和分组转发<br>\n2. <strong>数据链路层</strong>：帧传输和差错检测<br>\n1. <strong>物理层</strong>：比特流的透明传输<br><br><strong>记忆口诀：</strong>\"物数网传会表应\"<br><strong>英文：</strong>\"All People Seem To Need Data Processing\"",
    "context": "大纲：OSI参考模型"
  },
  {
    "id": "ch1_015",
    "chapter": "ch1",
    "type": "concept",
    "question": "OSI各层功能详解",
    "answer": "<strong>物理层：</strong>定义接口特性（机械/电气/功能/过程），传输比特流<br><br><strong>数据链路层：</strong>组装帧、节点到节点传输、差错检测(CRC)、流量控制<br><br><strong>网络层：</strong>路由选择、分组转发、拥塞控制，逻辑寻址(IP地址)<br><br><strong>传输层：</strong>端到端(进程到进程)可靠传输，分段/重组、差错/流量控制<br><br><strong>会话层：</strong>建立/管理/终止会话，数据同步和检查点机制<br><br><strong>表示层：</strong>数据格式转换、加密/解密、压缩/解压缩<br><br><strong>应用层：</strong>为应用进程提供网络服务(HTTP/FTP/SMTP/DNS等)",
    "context": "大纲：OSI各层功能"
  },
  {
    "id": "ch1_016",
    "chapter": "ch1",
    "type": "concept",
    "question": "TCP/IP四层模型详解",
    "answer": "<strong>TCP/IP模型</strong>是互联网实际使用的协议栈：<br><br><strong>1. 网络接口层：</strong>对应OSI物理层+数据链路层<br>• 协议：Ethernet、Wi-Fi、PPP<br><br><strong>2. 网际层(IP层)：</strong>对应OSI网络层<br>• 协议：IP、ICMP、ARP、RARP、OSPF<br>• 核心功能：路由和分组转发<br><br><strong>3. 传输层：</strong>对应OSI传输层<br>• 协议：TCP(可靠)、UDP(不可靠)<br><br><strong>4. 应用层：</strong>对应OSI应用层+表示层+会话层<br>• 协议：HTTP、FTP、SMTP、DNS、Telnet<br><br><strong>特点：</strong>以IP为核心，沙漏模型（IP是细腰）",
    "context": "大纲：TCP/IP模型"
  },
  {
    "id": "ch1_017",
    "chapter": "ch1",
    "type": "concept",
    "question": "五层参考模型",
    "answer": "<strong>五层参考模型</strong>综合OSI和TCP/IP优点，用于教学：<br><br>1. <strong>物理层</strong>：比特流传输<br>2. <strong>数据链路层</strong>：帧传输、差错检测<br>3. <strong>网络层</strong>：路由选择、分组转发<br>4. <strong>传输层</strong>：端到端数据传输<br>5. <strong>应用层</strong>：用户应用进程的网络服务<br><br><strong>与OSI区别：</strong>去掉表示层和会话层（实际中很少独立实现，由应用层处理）<br><br><strong>与TCP/IP区别：</strong>将网络接口层拆分为物理层和数据链路层，更清晰",
    "context": "大纲：五层参考模型"
  },
  {
    "id": "ch1_018",
    "chapter": "ch1",
    "type": "compare",
    "question": "OSI、TCP/IP与五层模型对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>OSI七层</th><th>TCP/IP四层</th><th>五层模型</th><th>典型协议</th></tr>\n<tr><td>应用层</td><td rowspan=\"3\">应用层</td><td>应用层</td><td>HTTP、FTP、DNS</td></tr>\n<tr><td>表示层</td><td>-</td><td>SSL/TLS、JPEG</td></tr>\n<tr><td>会话层</td><td>-</td><td>RPC、NetBIOS</td></tr>\n<tr><td>传输层</td><td>传输层</td><td>传输层</td><td>TCP、UDP</td></tr>\n<tr><td>网络层</td><td>网际层</td><td>网络层</td><td>IP、ICMP、OSPF</td></tr>\n<tr><td>数据链路层</td><td rowspan=\"2\">网络接口层</td><td>数据链路层</td><td>Ethernet、PPP</td></tr>\n<tr><td>物理层</td><td>物理层</td><td>RJ-45、光纤</td></tr></table><br><strong>关键：</strong>OSI理论完整但复杂；TCP/IP实用性强是互联网基础；五层适合教学",
    "context": "大纲：三种模型对比"
  },
  {
    "id": "ch1_019",
    "chapter": "ch1",
    "type": "concept",
    "question": "协议三要素",
    "answer": "<strong>网络协议(Protocol)</strong>是网络中数据交换的规则，由三要素组成：<br><br><strong>1. 语法(Syntax)：</strong>数据与控制信息的结构或格式（\"怎么讲\"）<br>• 如：IP首部格式、各字段长度和位置<br><br><strong>2. 语义(Semantics)：</strong>需要发出何种控制信息、完成何种动作（\"讲什么\"）<br>• 如：IP首部协议字段为6表示TCP<br><br><strong>3. 时序(Timing)：</strong>事件实现顺序的详细说明（\"何时讲\"）<br>• 如：TCP三次握手顺序<br><br><strong>考法：</strong>常考三要素的区分和举例",
    "context": "大纲：协议三要素"
  },
  {
    "id": "ch1_020",
    "chapter": "ch1",
    "type": "concept",
    "question": "接口与服务访问点(SAP)",
    "answer": "<strong>服务访问点SAP(Service Access Point)：</strong>同一系统中相邻两层实体交互的地方<br><br><strong>各层SAP：</strong><br>• 物理层：接口<br>• 数据链路层：MAC地址<br>• 网络层：IP地址<br>• 传输层：端口号<br><br><strong>服务原语：</strong>REQUEST(请求)、INDICATION(指示)、RESPONSE(响应)、CONFIRM(确认)<br><br><strong>协议与服务的区别：</strong><br>• 协议是\"水平的\"（对等实体之间的规则）<br>• 服务是\"垂直的\"（下层为上层提供功能）<br>• 协议的实现保证了服务的提供",
    "context": "大纲：接口、SAP、协议与服务"
  },
  {
    "id": "ch1_021",
    "chapter": "ch1",
    "type": "compare",
    "question": "面向连接服务与无连接服务",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>面向连接</th><th>无连接</th></tr>\n<tr><td>连接建立</td><td>通信前需建立</td><td>不需要</td></tr>\n<tr><td>数据传输</td><td>按序传输有确认</td><td>独立传输无确认</td></tr>\n<tr><td>可靠性</td><td>可靠(重传排序)</td><td>不可靠</td></tr>\n<tr><td>地址</td><td>连接建立时使用</td><td>每数据单元需完整地址</td></tr>\n<tr><td>典型协议</td><td>TCP、X.25</td><td>UDP、IP</td></tr>\n<tr><td>适用场景</td><td>文件传输、Web</td><td>视频流、DNS查询</td></tr></table><br><strong>注意：</strong>面向连接≠可靠传输。IP无连接，TCP在IP上提供面向连接可靠传输",
    "context": "大纲：面向连接服务和无连接服务"
  },
  {
    "id": "ch1_022",
    "chapter": "ch1",
    "type": "concept",
    "question": "各层PDU的名称",
    "answer": "<strong>协议数据单元PDU</strong>是各层传输的数据单位：<br><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>层次</th><th>PDU名称</th><th>说明</th></tr>\n<tr><td>应用层</td><td><strong>报文(Message)</strong></td><td>用户数据</td></tr>\n<tr><td>传输层</td><td><strong>报文段(Segment)</strong> / 用户数据报</td><td>TCP段 / UDP数据报</td></tr>\n<tr><td>网络层</td><td><strong>分组/数据报(Packet)</strong></td><td>IP分组</td></tr>\n<tr><td>数据链路层</td><td><strong>帧(Frame)</strong></td><td>加首部和尾部</td></tr>\n<tr><td>物理层</td><td><strong>比特(Bit)</strong></td><td>0和1比特流</td></tr></table><br><strong>封装过程：</strong>报文→加首部成报文段→加首部成分组→加首部尾部成帧→比特流",
    "context": "大纲：各层PDU"
  },
  {
    "id": "ch1_023",
    "chapter": "ch1",
    "type": "compare",
    "question": "各层网络设备对应",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>设备</th><th>层次</th><th>功能</th><th>寻址</th></tr>\n<tr><td><strong>中继器/集线器</strong></td><td>物理层</td><td>信号放大/广播转发</td><td>无寻址</td></tr>\n<tr><td><strong>网桥/交换机</strong></td><td>数据链路层</td><td>帧转发/MAC学习</td><td>MAC地址</td></tr>\n<tr><td><strong>路由器</strong></td><td>网络层</td><td>路由选择/分组转发</td><td>IP地址</td></tr>\n<tr><td><strong>网关</strong></td><td>传输层及以上</td><td>协议转换</td><td>-</td></tr></table><br><strong>关键区别：</strong><br>• 集线器：所有端口共享带宽，同一冲突域<br>• 交换机：每端口独立带宽，隔离冲突域<br>• 路由器：隔离广播域，连接不同网络",
    "context": "大纲：各层设备对应"
  },
  {
    "id": "ch1_024",
    "chapter": "ch1",
    "type": "calc",
    "question": "性能指标综合计算",
    "answer": "<strong>例题：</strong>主机A向B发送1000B分组，带宽1Mbps，链路长1000km，传播速率2×10⁸m/s<br><br><strong>求解：</strong><br>1. <strong>发送时延</strong> = 1000×8/(1×10⁶) = 8ms<br>2. <strong>传播时延</strong> = 1000×10³/(2×10⁸) = 5ms<br>3. <strong>总时延</strong> ≈ 8+5 = 13ms<br><br><strong>RTT</strong> = 2×传播时延 = 10ms<br><br><strong>时延带宽积</strong> = 5ms × 1Mbps = 5000bit<br>(链路上最多容纳5000个正在传播的比特)<br><br><strong>有效数据率</strong> = 8000bit/(8ms+10ms) ≈ 444.4kbps",
    "context": "大纲：性能指标综合计算"
  },
  {
    "id": "ch1_025",
    "chapter": "ch1",
    "type": "compare",
    "question": "三种数据交换方式对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>电路交换</th><th>报文交换</th><th>分组交换</th></tr>\n<tr><td>连接建立</td><td>需要</td><td>不需要</td><td>不需要</td></tr>\n<tr><td>传输单位</td><td>比特流</td><td>报文</td><td>分组</td></tr>\n<tr><td>存储转发</td><td>无</td><td>整报文</td><td>逐分组</td></tr>\n<tr><td>线路利用率</td><td>低</td><td>较高</td><td>高</td></tr>\n<tr><td>实时性</td><td>好</td><td>差</td><td>较好</td></tr>\n<tr><td>适用场景</td><td>电话通信</td><td>电报</td><td>计算机通信</td></tr></table><br><strong>408考法：</strong>常考三种交换方式特点对比、适用场景，以及分组交换中数据报和虚电路的区别",
    "context": "大纲：三种交换方式对比"
  },
  {
    "id": "ch2_001",
    "chapter": "ch2",
    "type": "concept",
    "question": "物理层的功能与四大特性",
    "answer": "<strong>物理层功能：</strong>确定与传输媒体的接口有关的特性，实现比特流的透明传输<br><br><strong>四大特性：</strong><br><strong>1. 机械特性：</strong>接口形状、引脚数目、排列方式（如RJ-45有8个引脚）<br><br><strong>2. 电气特性：</strong>电压范围、阻抗、传输速率、距离（如RS-232用-15V~-5V表示1）<br><br><strong>3. 功能特性：</strong>各引脚信号的意义（如数据线、控制线、地线）<br><br><strong>4. 过程特性：</strong>信号的时序关系（如先建立物理连接再传数据）",
    "context": "大纲：物理层功能与特性"
  },
  {
    "id": "ch2_002",
    "chapter": "ch2",
    "type": "concept",
    "question": "信号的分类",
    "answer": "<strong>信号分类：</strong><br><br><strong>按取值分类：</strong><br>• <strong>模拟信号(Analog)：</strong>连续变化的信号，取值无限多个<br>• <strong>数字信号(Digital)：</strong>离散的信号，取值有限（通常为0和1）<br><br><strong>按传输方式分类：</strong><br>• <strong>基带信号：</strong>数字信号直接传输，不需调制<br>• <strong>宽带信号：</strong>经过调制后在模拟信道上传输<br><br><strong>编码方式：</strong><br>• 数字数据→数字信号：NRZ、曼彻斯特编码等<br>• 数字数据→模拟信号：ASK、FSK、PSK、QAM<br>• 模拟数据→数字信号：PCM编码<br>• 模拟数据→模拟信号：调幅/调频/调相",
    "context": "大纲：信号分类"
  },
  {
    "id": "ch2_003",
    "chapter": "ch2",
    "type": "concept",
    "question": "通信方式（单工/半双工/全双工）",
    "answer": "<strong>1. 单工(Simplex)：</strong><br>• 只能单向传输<br>• 如：电视广播、无线广播<br>• 需要一条信道<br><br><strong>2. 半双工(Half-Duplex)：</strong><br>• 双方都可以收发，但不能同时<br>• 如：对讲机<br>• 需要一条信道<br><br><strong>3. 全双工(Full-Duplex)：</strong><br>• 双方可以同时收发<br>• 如：电话<br>• 需要两条信道（或频率复用一条物理线路）<br><br><strong>注意：</strong>全双工需要两条独立信道或频率分割，半双工只需一条",
    "context": "大纲：通信方式"
  },
  {
    "id": "ch2_004",
    "chapter": "ch2",
    "type": "concept",
    "question": "NRZ编码（不归零编码）",
    "answer": "<strong>NRZ(Non-Return-to-Zero)编码：</strong><br><br><strong>NRZ-L(电平)：</strong><br>• 高电平表示1，低电平表示0（或反之）<br>• 问题：连续相同比特时无信号变化，难以同步<br><br><strong>NRZ-I(反相)：</strong><br>• 遇到1则翻转电平，遇到0保持不变<br>• 解决了连续1的同步问题，但连续0仍有问题<br><br><strong>优缺点：</strong><br>• 优点：编码简单，效率高（1个比特只需1个信号元素）<br>• 缺点：含直流分量，缺乏同步能力<br>• 编码效率：1bit/波特 = 100%<br><br><strong>考法：</strong>常考NRZ-L和NRZ-I的区别，以及各自优缺点",
    "context": "大纲：数字数据编码为数字信号"
  },
  {
    "id": "ch2_005",
    "chapter": "ch2",
    "type": "concept",
    "question": "曼彻斯特编码（含SVG波形图）",
    "answer": "<strong>曼彻斯特编码(Manchester Encoding)：</strong><br><br><strong>编码规则：</strong><br>• 每个比特周期中间有一次跳变<br>• <strong>1</strong>：前半高电平，后半低电平（↓下降沿）<br>• <strong>0</strong>：前半低电平，后半高电平（↑上升沿）<br>（也有教材用相反约定）<br><br><strong>特点：</strong><br>• 自含时钟信号（每比特中间有跳变，便于同步）<br>• 无直流分量<br>• 编码效率：1bit/2个信号变化 = 50%<br>• 带宽需求是NRZ的2倍<br><br><strong>应用：</strong>以太网(IEEE 802.3)使用曼彻斯特编码<br><br><svg width=\"420\" height=\"120\" viewBox=\"0 0 420 120\"><text x=\"10\" y=\"15\" font-size=\"12\" font-family=\"monospace\">数据: 1   0   1   1   0   0</text><line x1=\"30\" y1=\"30\" x2=\"390\" y2=\"30\" stroke=\"#ccc\" stroke-width=\"1\"/><line x1=\"30\" y1=\"55\" x2=\"390\" y2=\"55\" stroke=\"#ccc\" stroke-width=\"1\"/><line x1=\"30\" y1=\"80\" x2=\"390\" y2=\"80\" stroke=\"#ccc\" stroke-width=\"1\"/><polyline points=\"30,80 30,30 60,30 60,80 90,80 90,30 120,30 120,80 150,80 150,30 180,30 180,80 210,80 210,30 240,30 240,80 270,80 270,30 300,30 300,80 330,80 330,30 360,30 360,80 390,80\" fill=\"none\" stroke=\"#2196F3\" stroke-width=\"2\"/><text x=\"42\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"102\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text><text x=\"162\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"222\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"282\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text><text x=\"342\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text></svg>",
    "context": "大纲：曼彻斯特编码"
  },
  {
    "id": "ch2_006",
    "chapter": "ch2",
    "type": "concept",
    "question": "差分曼彻斯特编码（含SVG波形图）",
    "answer": "<strong>差分曼彻斯特编码：</strong><br><br><strong>编码规则：</strong><br>• 每个比特周期中间必有一次跳变（用于时钟同步）<br>• <strong>比特开始处</strong>：有跳变表示0，无跳变表示1<br>（也有教材用相反约定）<br><br><strong>与曼彻斯特的区别：</strong><br>• 曼彻斯特：比特中间跳变方向决定数据<br>• 差分曼彻斯特：比特开始处有无跳变决定数据<br><br><strong>特点：</strong><br>• 自含时钟、无直流分量<br>• 编码效率50%<br>• 抗干扰性更好（用相对变化而非绝对电平）<br><br><svg width=\"420\" height=\"120\" viewBox=\"0 0 420 120\"><text x=\"10\" y=\"15\" font-size=\"12\" font-family=\"monospace\">数据: 1   0   1   1   0   0</text><line x1=\"30\" y1=\"30\" x2=\"390\" y2=\"30\" stroke=\"#ccc\" stroke-width=\"1\"/><line x1=\"30\" y1=\"55\" x2=\"390\" y2=\"55\" stroke=\"#ccc\" stroke-width=\"1\"/><line x1=\"30\" y1=\"80\" x2=\"390\" y2=\"80\" stroke=\"#ccc\" stroke-width=\"1\"/><polyline points=\"30,30 30,80 60,80 60,30 90,30 90,80 120,80 120,30 150,30 150,30 180,30 180,80 210,80 210,30 240,30 240,80 270,80 270,30 300,30 300,80 330,80 330,30 360,30 360,80 390,80\" fill=\"none\" stroke=\"#FF5722\" stroke-width=\"2\"/><text x=\"42\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"102\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text><text x=\"162\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"222\" y=\"105\" font-size=\"11\" fill=\"#333\">1</text><text x=\"282\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text><text x=\"342\" y=\"105\" font-size=\"11\" fill=\"#333\">0</text></svg>",
    "context": "大纲：差分曼彻斯特编码"
  },
  {
    "id": "ch2_007",
    "chapter": "ch2",
    "type": "concept",
    "question": "ASK、FSK、PSK、QAM调制方式",
    "answer": "<strong>数字数据调制为模拟信号：</strong><br><br><strong>1. ASK(幅移键控)：</strong>用载波幅度表示数据<br>• 幅度高=1，幅度低=0<br>• 抗干扰能力差<br><br><strong>2. FSK(频移键控)：</strong>用载波频率表示数据<br>• 频率f1=1，频率f2=0<br>• 抗干扰能力强<br><br><strong>3. PSK(相移键控)：</strong>用载波相位表示数据<br>• 相位0°=1，180°=0（2-PSK/BPSK）<br>• 4-PSK(QPSK)用4个相位表示2bit<br><br><strong>4. QAM(正交幅度调制)：</strong>ASK+PSK结合<br>• 同时改变幅度和相位<br>• 如16-QAM可表示4bit，64-QAM表示6bit",
    "context": "大纲：调制方式"
  },
  {
    "id": "ch2_008",
    "chapter": "ch2",
    "type": "formula",
    "question": "比特率与波特率的关系",
    "answer": "<strong>比特率(Bit Rate)：</strong>每秒传输的比特数，单位bps<br><strong>波特率(Baud Rate)：</strong>每秒传输的信号元素(码元)数，单位Baud<br><br><strong>关系公式：</strong><br><code>比特率 = 波特率 × log₂(V)</code><br>其中V为信号的离散等级数(码元可取的状态数)<br><br><strong>例题：</strong><br>• 若波特率=1000Baud，每个码元有4种状态(V=4)<br>• 比特率 = 1000 × log₂(4) = 1000 × 2 = 2000bps<br><br><strong>关键点：</strong><br>• 当V=2时，比特率=波特率（1码元=1bit）<br>• 增加V可提高比特率，但抗干扰能力下降<br>• 曼彻斯特编码：波特率=2×比特率",
    "context": "大纲：比特率与波特率"
  },
  {
    "id": "ch2_009",
    "chapter": "ch2",
    "type": "formula",
    "question": "奈奎斯特准则（无噪声信道容量）",
    "answer": "<strong>奈奎斯特准则</strong>（理想低通信道）：<br><br><code>C = 2W log₂V</code>（b/s）<br>• W：带宽(Hz)，V：码元离散电平数<br><br><strong>核心含义</strong>：<br>① 在理想低通信道下，存在<strong>码间串扰</strong>限制的最高码元传输速率 = 2W Baud<br>② 超过此速率会出现<strong>码间串扰</strong>（码元之间相互干扰，接收端无法正确识别）<br>③ 提高数据率的方法：增加码元的离散电平数V（但受噪声限制）<br><br><strong>做题要点</strong>：<br>• 做题时奈氏和香农两个公式都要算，取<strong>较小值</strong><br>• 有信噪比条件时，一般香农算出的结果更小<br>• V的呈现形式：幅度、相位、频率、离散电平",
    "context": "大纲：奈奎斯特准则"
  },
  {
    "id": "ch2_010",
    "chapter": "ch2",
    "type": "formula",
    "question": "香农定理（有噪声信道容量）",
    "answer": "<strong>香农(Shannon)定理：</strong><br>有噪声信道的最大数据率：<br><br><code>C = W × log₂(1 + S/N)  (bps)</code><br><br>• W：信道带宽(Hz)<br>• S/N：信噪比（信号功率/噪声功率）<br><br><strong>信噪比单位换算：</strong><br>• 信噪比(dB) = 10 × log₁₀(S/N)<br>• 如：30dB → S/N = 1000<br><br><strong>例题：</strong>信道带宽4kHz，信噪比30dB：<br>S/N = 10^(30/10) = 1000<br>C = 4000 × log₂(1+1000) ≈ 4000 × 9.97 ≈ 39.88kbps<br><br><strong>注意：</strong>香农定理给出的是理论上限，实际速率更低",
    "context": "大纲：香农定理"
  },
  {
    "id": "ch2_011",
    "chapter": "ch2",
    "type": "calc",
    "question": "奈奎斯特与香农定理综合计算",
    "answer": "<strong>例题：</strong>信道带宽4kHz，信噪比30dB<br><br><strong>1. 求信噪比数值：</strong><br>S/N = 10^(30/10) = 1000<br><br><strong>2. 香农极限：</strong><br>C = 4000 × log₂(1001) ≈ 39.88kbps<br><br><strong>3. 奈奎斯特要求的信号等级：</strong><br>若要达到39.88kbps：<br>39880 = 2 × 4000 × log₂(V)<br>log₂(V) = 4.985 → V ≈ 32<br>需要32种信号等级<br><br><strong>解题策略：</strong><br>• 题目给信噪比→先用香农求上限<br>• 题目给信号等级数→用奈奎斯特<br>• 两者都给→取较小值",
    "context": "大纲：奈奎斯特与香农综合计算"
  },
  {
    "id": "ch2_012",
    "chapter": "ch2",
    "type": "calc",
    "question": "QAM调制速率计算",
    "answer": "<strong>QAM(正交幅度调制)速率计算：</strong><br><br><strong>公式：</strong><br><code>数据速率 = 波特率 × 每码元比特数</code><br><code>每码元比特数 = log₂(星座图点数)</code><br><br><strong>例题1：</strong>16-QAM，波特率2000Baud<br>• 每码元 = log₂(16) = 4bit<br>• 数据速率 = 2000 × 4 = 8000bps<br><br><strong>例题2：</strong>64-QAM，带宽20MHz<br>• 奈奎斯特最大波特率 = 2 × 20MHz = 40MBaud<br>• 每码元 = log₂(64) = 6bit<br>• 最大数据速率 = 40M × 6 = 240Mbps<br><br><strong>408考法：</strong>常与奈奎斯特准则结合出题",
    "context": "大纲：QAM速率计算"
  },
  {
    "id": "ch2_013",
    "chapter": "ch2",
    "type": "process",
    "question": "PCM脉冲编码调制",
    "answer": "<strong>PCM(Pulse Code Modulation)脉冲编码调制：</strong><br>将模拟信号转换为数字信号的标准方法<br><br><strong>三个步骤：</strong><br><strong>1. 采样(Sampling)：</strong><br>• 按固定时间间隔采集信号值<br>• 采样频率 ≥ 2×信号最高频率（奈奎斯特采样定理）<br>• 如电话信号4kHz→采样频率≥8kHz<br><br><strong>2. 量化(Quantizing)：</strong><br>• 将采样值近似为有限个离散值<br>• 量化级数越多，精度越高<br><br><strong>3. 编码(Encoding)：</strong><br>• 将量化值转换为二进制码<br>• 如256个量化级→每样本8bit<br><br><strong>例题：</strong>电话信号带宽4kHz，采样8kHz，每样本8bit→数据率=64kbps",
    "context": "大纲：PCM编码"
  },
  {
    "id": "ch2_014",
    "chapter": "ch2",
    "type": "compare",
    "question": "传输介质对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>介质</th><th>特点</th><th>速率</th><th>距离</th></tr>\n<tr><td><strong>双绞线</strong></td><td>最常用，分UTP/STP</td><td>10M~10Gbps</td><td>100m</td></tr>\n<tr><td><strong>同轴电缆</strong></td><td>抗干扰强，分50Ω/75Ω</td><td>10M~1Gbps</td><td>500m</td></tr>\n<tr><td><strong>单模光纤</strong></td><td>长距离，芯径小</td><td>10Gbps+</td><td>几十km</td></tr>\n<tr><td><strong>多模光纤</strong></td><td>短距离，芯径大</td><td>10Gbps</td><td>2km</td></tr>\n<tr><td><strong>无线电波</strong></td><td>穿透强，全方向</td><td>变化大</td><td>远</td></tr>\n<tr><td><strong>微波</strong></td><td>方向性强，视距</td><td>高</td><td>几km</td></tr></table><br><strong>考法：</strong>常考各介质特点对比、适用场景",
    "context": "大纲：传输介质"
  },
  {
    "id": "ch2_015",
    "chapter": "ch2",
    "type": "concept",
    "question": "FDM、TDM、WDM、CDM信道复用",
    "answer": "<strong>信道复用：</strong>多个信号共享同一物理信道<br><br><strong>1. FDM(频分复用)：</strong><br>• 按频率划分信道，每用户占一个频带<br>• 如：有线电视、广播<br><br><strong>2. TDM(时分复用)：</strong><br>• 按时间划分，每用户占一个时隙<br>• 固定TDM可能浪费（用户无数据时隙空闲）<br>• 统计TDM(STDM)动态分配时隙<br><br><strong>3. WDM(波分复用)：</strong><br>• 光纤中的FDM，按光波长划分<br>• 一根光纤同时传输多路不同波长的光<br><br><strong>4. CDM(码分复用)：</strong><br>• 每用户分配唯一码片序列<br>• 同频同时隙传输，靠码片区分<br>• CDMA：码分多址",
    "context": "大纲：信道复用方式"
  },
  {
    "id": "ch2_016",
    "chapter": "ch2",
    "type": "calc",
    "question": "CDMA码片序列计算",
    "answer": "<strong>CDMA码片计算规则：</strong><br><br><strong>码片正交性：</strong><br>• 两个码片内积=0（正交），自己内积=1<br>• 内积公式：S·T = (1/n)ΣSᵢ×Tᵢ<br><br><strong>发送规则：</strong><br>• 发送1 → 发送码片序列S<br>• 发送0 → 发送码片序列的反码(-S)<br>• 不发送 → 发送0<br><br><strong>接收解码：</strong><br>• 接收信号R = S₁+S₂+...<br>• 要获取某站数据：R·该站码片<br>• 结果=1→发送1，结果=-1→发送0，结果=0→未发送<br><br><strong>例题：</strong>码片长度8，A站码片(-1,-1,-1,+1,+1,-1,+1,+1)<br>若B站码片与A正交，则S_A·S_B = 0",
    "context": "大纲：CDMA码片计算"
  },
  {
    "id": "ch2_017",
    "chapter": "ch2",
    "type": "concept",
    "question": "中继器与5-4-3规则",
    "answer": "<strong>中继器</strong>（Repeater）：<br>① 将信号整形放大再转发出去，扩大网络传输距离<br>② 原理是<strong>信号再生</strong>，而非简单放大<br>③ 有两个端口，数据从一个端口进入，从另一个端口发出<br>④ <strong>5-4-3规则</strong>：用4个中继器串联的5段通信介质中，只有3段可以连接计算机<br>⑤ 中继器再生<strong>数字信号</strong>，放大器放大<strong>模拟信号</strong><br><br><strong>重要限制</strong>：<br>• 中继器和集线器连接的网段属于<strong>同一个局域网</strong><br>• <strong>不能连接两个具有不同速率、不同协议的局域网</strong><br>• 不能分割冲突域，也不能分割广播域",
    "context": "大纲：中继器、5-4-3规则"
  },
  {
    "id": "ch2_018",
    "chapter": "ch2",
    "type": "concept",
    "question": "集线器(Hub)的特点",
    "answer": "<strong>集线器</strong>（Hub）：<br>① 集线器就是<strong>多端口的中继器</strong><br>② 不具备定向传送能力，一个端口进入的数据会被转发到<strong>其余所有端口</strong><br>③ 只能工作在<strong>半双工</strong>模式<br>④ 连接的网段属于同一个局域网<br>⑤ <strong>不能连接不同速率、不同协议的局域网</strong><br>⑥ 不能分割冲突域，也不能分割广播域（所有端口在同一冲突域）<br><br><strong>与交换机的区别</strong>：<br>• 集线器：物理层设备，一进全出，共享带宽<br>• 交换机：数据链路层设备，MAC地址转发，独占带宽",
    "context": "大纲：集线器"
  },
  {
    "id": "ch2_019",
    "chapter": "ch2",
    "type": "concept",
    "question": "单极性编码与双极性编码",
    "answer": "<strong>单极性编码：</strong><br>• 只用一种电平（如+V表示1，0表示0）<br>• 包含直流分量<br>• 类型：NRZ（不归零）、RZ（归零）<br><br><strong>双极性编码：</strong><br>• 用两种电平（如+V和-V）<br>• <strong>双极性AMI(交替传号反转)：</strong><br>&nbsp;&nbsp;- 0用0电平表示<br>&nbsp;&nbsp;- 1交替用+V和-V表示<br>&nbsp;&nbsp;- 无直流分量<br>• <strong>双极性8零替换(B8ZS)：</strong>AMI的改进，解决长0同步问题<br><br><strong>对比：</strong><br>• 单极性简单但有直流分量<br>• 双极性无直流分量，抗干扰更好",
    "context": "大纲：编码方式"
  },
  {
    "id": "ch2_020",
    "chapter": "ch2",
    "type": "compare",
    "question": "基带传输与宽带传输",
    "answer": "<strong>基带传输(Baseband)：</strong><br>• 数字信号直接在信道上传输<br>• 不进行调制<br>• 信号占满整个带宽<br>• 双向传输<br>• 如：以太网<br><br><strong>宽带传输(Broadband)：</strong><br>• 模拟信号在信道上传输<br>• 需要调制（将数字信号转为模拟信号）<br>• 可进行频分复用<br>• 单向传输（需两条信道实现双向）<br>• 如：有线电视<br><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>基带</th><th>宽带</th></tr>\n<tr><td>信号类型</td><td>数字</td><td>模拟</td></tr>\n<tr><td>调制</td><td>不需要</td><td>需要</td></tr>\n<tr><td>方向</td><td>双向</td><td>单向</td></tr></table>",
    "context": "大纲：基带传输与宽带传输"
  },
  {
    "id": "ch2_021",
    "chapter": "ch2",
    "type": "formula",
    "question": "信道容量综合计算",
    "answer": "<strong>信道容量计算总结：</strong><br><br><strong>奈奎斯特（无噪声）：</strong><br><code>C = 2W·log₂V</code><br><br><strong>香农（有噪声）：</strong><br><code>C = W·log₂(1+S/N)</code><br><br><strong>解题步骤：</strong><br>1. 判断是无噪声还是有噪声<br>2. 无噪声→用奈奎斯特<br>3. 有噪声→用香农<br>4. 两者都给→取min(两者结果)<br><br><strong>例题：</strong>信道带宽3kHz，信噪比20dB，用8种信号状态<br>• 香农：S/N=100, C=3000×log₂(101)≈19.97kbps<br>• 奈奎斯特：C=2×3000×log₂8=18kbps<br>• 实际最大：min(19.97, 18) = 18kbps",
    "context": "大纲：信道容量综合计算"
  },
  {
    "id": "ch2_022",
    "chapter": "ch2",
    "type": "calc",
    "question": "曼彻斯特编码的带宽计算",
    "answer": "<strong>曼彻斯特编码带宽分析：</strong><br><br><strong>核心关系：</strong><br>曼彻斯特编码每比特有2个信号变化<br><code>波特率 = 2 × 比特率</code><br><code>所需带宽 = 波特率 = 2 × 比特率</code><br><br><strong>例题：</strong>以太网数据率10Mbps<br>• 波特率 = 2 × 10M = 20MBaud<br>• 所需带宽 ≥ 20MHz<br><br><strong>对比NRZ编码：</strong><br>NRZ编码每比特1个信号变化<br>• 波特率 = 比特率 = 10Mbps<br>• 所需带宽 = 10MHz<br><br><strong>结论：</strong>曼彻斯特编码虽然自含时钟，但需要2倍带宽",
    "context": "大纲：曼彻斯特编码带宽计算"
  },
  {
    "id": "ch2_023",
    "chapter": "ch2",
    "type": "formula",
    "question": "采样定理与数据率计算",
    "answer": "<strong>奈奎斯特采样定理：</strong><br><code>采样频率 ≥ 2 × 信号最高频率</code><br><br>只有满足此条件，才能从采样值无失真地恢复原始信号<br><br><strong>数据率计算公式：</strong><br><code>数据率 = 采样频率 × 每样本比特数</code><br><code>每样本比特数 = log₂(量化级数)</code><br><br><strong>例题：</strong>模拟信号最高频率4kHz，量化为256级<br>• 采样频率 = 2 × 4kHz = 8kHz<br>• 每样本 = log₂(256) = 8bit<br>• 数据率 = 8000 × 8 = 64kbps<br><br><strong>应用：</strong>电话系统标准数据率为64kbps（8kHz采样，8bit量化）",
    "context": "大纲：采样定理"
  },
  {
    "id": "ch2_024",
    "chapter": "ch2",
    "type": "concept",
    "question": "E1与T1时分复用系统",
    "answer": "<strong>T1系统（北美/日本）：</strong><br>• 24路PCM信号复用<br>• 每路8bit，加1bit帧同步<br>• 每帧 = 24×8 + 1 = 193bit<br>• 采样频率8kHz<br>• T1速率 = 193 × 8000 = 1.544Mbps<br><br><strong>E1系统（欧洲/中国）：</strong><br>• 32路PCM信号复用<br>• 每路8bit，每帧 = 32×8 = 256bit<br>• 其中30路语音，2路控制（同步+信令）<br>• E1速率 = 256 × 8000 = 2.048Mbps<br><br><strong>更高级别：</strong><br>• T2 = 4×T1 = 6.312Mbps<br>• E2 = 4×E1 = 8.448Mbps",
    "context": "大纲：TDM复用实例"
  },
  {
    "id": "ch2_025",
    "chapter": "ch2",
    "type": "calc",
    "question": "物理层综合计算题",
    "answer": "<strong>综合例题：</strong>某信道带宽4kHz，信噪比30dB<br><br><strong>(1) 求信道最大数据率：</strong><br>S/N = 10^(30/10) = 1000<br>C = 4000 × log₂(1001) ≈ 39.88kbps<br><br><strong>(2) 若使用PCM，采样频率和量化级数：</strong><br>采样频率 = 2 × 4kHz = 8kHz<br>要达到39.88kbps：<br>每样本比特 = 39880/8000 ≈ 5<br>量化级数 = 2⁵ = 32<br><br><strong>(3) 若用16-QAM调制：</strong><br>每码元4bit<br>波特率 = 39880/4 ≈ 9970Baud<br>所需带宽(奈奎斯特) = 9970/2 ≈ 4985Hz<br>实际带宽4kHz不够，需要降低数据率",
    "context": "大纲：物理层综合计算"
  },
  {
    "id": "ch3_001",
    "chapter": "ch3",
    "type": "concept",
    "question": "数据链路层的功能概述",
    "answer": "<strong>数据链路层</strong>在物理层之上，将原始的物理线路变成逻辑上无差错的数据链路<br><br><strong>主要功能：</strong><br>1. <strong>组帧(Framing)：</strong>将网络层数据封装成帧<br>2. <strong>差错控制：</strong>检测和纠正传输错误（CRC、海明码）<br>3. <strong>流量控制：</strong>控制发送速率，防止接收方溢出<br>4. <strong>访问控制：</strong>决定哪个设备有权发送（MAC协议）<br><br><strong>三个基本问题：</strong><br>• 封装成帧：帧定界、帧同步<br>• 透明传输：保证数据中任何比特组合都能传输<br>• 差错控制：检测和纠正错误",
    "context": "大纲：数据链路层功能"
  },
  {
    "id": "ch3_002",
    "chapter": "ch3",
    "type": "concept",
    "question": "四种组帧方法",
    "answer": "<strong>1. 字符计数法：</strong><br>帧首部用一个字段标明帧的字节数<br>• 缺点：计数字段出错则后续帧全部出错<br><br><strong>2. 字节填充法(字符填充)：</strong><br>用特殊字符标记帧的开始和结束<br>• SOH(0x01)表示帧开始，EOT(0x04)表示帧结束<br>• 数据中出现特殊字符时转义：ESC + 特殊字符<br><br><strong>3. 比特填充法(零比特填充)：</strong><br>用特殊比特串01111110标记帧界<br>• 数据中每出现5个连续1，自动插入一个0<br>• 接收方每收到5个连续1，删除后面的0<br>• HDLC协议使用此方法<br><br><strong>4. 违规编码法：</strong><br>利用物理层编码中不用的电平模式<br>如曼彻斯特编码中使用\"高-高\"或\"低-低\"",
    "context": "大纲：组帧方法"
  },
  {
    "id": "ch3_003",
    "chapter": "ch3",
    "type": "concept",
    "question": "奇偶校验码",
    "answer": "<strong>奇偶校验：</strong>最简单的差错检测方法<br><br><strong>奇校验：</strong>数据+校验位中1的个数为奇数<br><strong>偶校验：</strong>数据+校验位中1的个数为偶数<br><br><strong>实现：</strong><br>• 发送方计算校验位，附加到数据后<br>• 接收方检验1的个数是否满足要求<br><br><strong>局限性：</strong><br>• 只能检测<strong>奇数个</strong>比特错误<br>• 不能检测偶数个比特错误<br>• 不能纠错<br><br><strong>例题：</strong>数据1011001<br>• 奇校验位=0（1的个数为4，加0变为5=奇数）<br>• 偶校验位=1（1的个数为4，加1变为5≠偶数，应为0）<br>→ 偶校验位=0（已有4个1，偶数）",
    "context": "大纲：奇偶校验"
  },
  {
    "id": "ch3_004",
    "chapter": "ch3",
    "type": "concept",
    "question": "CRC循环冗余校验详解",
    "answer": "<strong>CRC(Cyclic Redundancy Check)：</strong><br>数据链路层最常用的差错检测方法<br><br><strong>原理：</strong><br>• 发送方：数据后附加FCS(帧检验序列)<br>• 接收方：用相同除数去除，余数为0则无错<br><br><strong>计算步骤：</strong><br>1. 设生成多项式G(x)，确定除数<br>2. 数据后补r个0（r=多项式最高次幂）<br>3. 用模2除法（异或运算）求余数<br>4. 余数即为FCS，附加到数据后<br><br><strong>模2运算：</strong><br>• 模2加法=异或(XOR)：0+0=0, 0+1=1, 1+0=1, 1+1=0<br>• 模2除法：用异或代替减法<br><br><strong>注意：</strong>CRC只能检错不能纠错（除特定情况）",
    "context": "大纲：CRC校验"
  },
  {
    "id": "ch3_005",
    "chapter": "ch3",
    "type": "concept",
    "question": "海明码详解",
    "answer": "<strong>海明码(Hamming Code)：</strong>既能检错又能纠错的编码<br><br><strong>基本原理：</strong><br>在数据位中插入r个校验位，满足：<br><code>2^r ≥ m + r + 1</code>（m为数据位数）<br><br><strong>校验位位置：</strong>2的幂次方位置（1,2,4,8,16...）<br><br><strong>校验规则：</strong><br>• 位号可以表示为参与校验的校验位位号之和<br>• 如位号7=1+2+4，参与P1、P2、P4的校验<br><br><strong>纠错方法：</strong><br>• 计算所有校验位的校验结果S<br>• S=0：无错<br>• S≠0：S的值即为出错的位号<br><br><strong>例题：</strong>数据1011，需4个校验位(2⁴≥4+4+1)",
    "context": "大纲：海明码"
  },
  {
    "id": "ch3_006",
    "chapter": "ch3",
    "type": "process",
    "question": "停止等待协议",
    "answer": "<strong>停止等待协议(Stop-and-Wait)：</strong><br><br><strong>工作流程：</strong><br>1. 发送方发送一帧后停止等待<br>2. 接收方收到后返回ACK确认<br>3. 发送方收到ACK后发送下一帧<br>4. 若超时未收到ACK，则重传<br><br><strong>特点：</strong><br>• 发送窗口=1，接收窗口=1<br>• 每次只发送一帧，等待确认<br>• 简单但效率低<br><br><strong>序号：</strong>只需0和1两个序号（交替使用）<br><br><strong>信道利用率：</strong><br><code>U = T_d / (T_d + RTT + T_a)</code><br>T_d=发送时延，RTT=往返时延，T_a=确认帧发送时延<br>当RTT很大时，利用率很低",
    "context": "大纲：停止等待协议"
  },
  {
    "id": "ch3_007",
    "chapter": "ch3",
    "type": "process",
    "question": "GBN后退N帧协议",
    "answer": "<strong>GBN(Go-Back-N)后退N帧协议：</strong><br><br><strong>核心思想：</strong>发送窗口>1，允许连续发送多帧；出错时从出错帧开始全部重传<br><br><strong>规则：</strong><br>• 发送窗口大小：1 ≤ W_t ≤ 2^n - 1（n为序号位数）<br>• 接收窗口大小：W_r = 1<br>• 接收方只按序接收，丢弃乱序帧<br>• 累积确认：ACK_n表示n及之前所有帧已正确接收<br>• 超时：从超时帧开始重传窗口内所有帧<br><br><strong>优缺点：</strong><br>• 优点：实现简单，发送效率高<br>• 缺点：出错时重传大量帧，浪费带宽<br><br><strong>窗口大小限制：</strong>W_t ≤ 2^n - 1（如序号3bit，W_t ≤ 7）",
    "context": "大纲：GBN协议"
  },
  {
    "id": "ch3_008",
    "chapter": "ch3",
    "type": "process",
    "question": "SR选择重传协议",
    "answer": "<strong>SR(Selective Repeat)选择重传协议：</strong><br><br><strong>核心思想：</strong>只重传出错的帧，不重传已正确接收的帧<br><br><strong>规则：</strong><br>• 发送窗口大小：W_t ≤ 2^(n-1)<br>• 接收窗口大小：W_r ≤ 2^(n-1)<br>• 接收方缓存乱序帧<br>• 逐帧确认（非累积确认）<br>• 超时：只重传超时的那一帧<br><br><strong>优缺点：</strong><br>• 优点：只重传出错帧，带宽利用率高<br>• 缺点：实现复杂，需要缓存乱序帧<br><br><strong>窗口大小限制：</strong>W_t + W_r ≤ 2^n<br><br><strong>与GBN的关键区别：</strong><br>• GBN累积确认，SR逐帧确认<br>• GBN重传所有后续帧，SR只重传出错帧",
    "context": "大纲：SR协议"
  },
  {
    "id": "ch3_009",
    "chapter": "ch3",
    "type": "compare",
    "question": "GBN与SR协议对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>GBN</th><th>SR</th></tr>\n<tr><td>发送窗口</td><td>1 &lt; W_t ≤ 2^n-1</td><td>W_t ≤ 2^(n-1)</td></tr>\n<tr><td>接收窗口</td><td>W_r = 1</td><td>W_r ≤ 2^(n-1)</td></tr>\n<tr><td>确认方式</td><td>累积确认</td><td>逐帧确认</td></tr>\n<tr><td>乱序帧</td><td>丢弃</td><td>缓存</td></tr>\n<tr><td>重传策略</td><td>重传所有后续帧</td><td>只重传出错帧</td></tr>\n<tr><td>实现复杂度</td><td>简单</td><td>复杂</td></tr>\n<tr><td>带宽效率</td><td>出错时浪费大</td><td>高效</td></tr></table>",
    "context": "大纲：GBN与SR对比"
  },
  {
    "id": "ch3_010",
    "chapter": "ch3",
    "type": "formula",
    "question": "信道利用率计算",
    "answer": "<strong>信道利用率：</strong><br><code>U = (n × T_d) / (T_d + RTT + T_a)</code><br>其中n=窗口大小，T_d=发送时延，T_a=确认帧时延<br><br><strong>停止等待(U=1)：</strong><br><code>U = T_d / (T_d + RTT + T_a)</code><br><br><strong>例题：</strong>数据帧1000B，确认帧40B，带宽1Mbps，RTT=50ms<br>• T_d = 8000/10⁶ = 8ms<br>• T_a = 320/10⁶ = 0.32ms<br>• 停止等待U = 8/(8+50+0.32) ≈ 13.7%<br>• 若GBN窗口大小为7：U = 7×8/58.32 ≈ 96%<br><br><strong>考法：</strong>常考不同协议下的信道利用率对比",
    "context": "大纲：信道利用率"
  },
  {
    "id": "ch3_011",
    "chapter": "ch3",
    "type": "concept",
    "question": "CSMA三种坚持策略",
    "answer": "<strong>CSMA(载波监听多路访问)：</strong>发送前先监听信道<br><br><strong>1. 1-坚持CSMA：</strong><br>• 信道忙→一直监听直到空闲→立即发送<br>• 冲突概率高（多人同时等待同时发送）<br><br><strong>2. 非坚持CSMA：</strong><br>• 信道忙→随机等待一段时间再监听<br>• 冲突概率低，但延迟大<br><br><strong>3. p-坚持CSMA：</strong><br>• 信道空闲→以概率p发送，以概率(1-p)推迟一个时隙<br>• 信道忙→等待下一个时隙再监听<br>• 是1-坚持和非坚持的折中<br><br><strong>对比：</strong><br>• 1-坚持：冲突多，延迟小<br>• 非坚持：冲突少，延迟大<br>• p-坚持：平衡冲突和延迟",
    "context": "大纲：CSMA协议"
  },
  {
    "id": "ch3_012",
    "chapter": "ch3",
    "type": "concept",
    "question": "ALOHA协议（纯ALOHA与时隙ALOHA）",
    "answer": "<strong>纯ALOHA：</strong><br>• 有数据就发送<br>• 冲突后随机等待重传<br>• 吞吐量 S = G×e^(-2G)，最大约0.184（G=0.5时）<br><br><strong>时隙ALOHA：</strong><br>• 时间划分为等长时隙<br>• 只能在时隙开始时发送<br>• 吞吐量 S = G×e^(-G)，最大约0.368（G=1时）<br><br><strong>对比：</strong><br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>纯ALOHA</th><th>时隙ALOHA</th></tr>\n<tr><td>发送时机</td><td>任意时刻</td><td>时隙开始</td></tr>\n<tr><td>最大吞吐率</td><td>18.4%</td><td>36.8%</td></tr>\n<tr><td>冲突窗口</td><td>2T</td><td>T</td></tr></table>",
    "context": "大纲：ALOHA协议"
  },
  {
    "id": "ch3_013",
    "chapter": "ch3",
    "type": "process",
    "question": "CSMA/CD协议流程",
    "answer": "<strong>CSMA/CD(载波监听多路访问/碰撞检测)：</strong><br>用于有线以太网<br><br><strong>流程：</strong><br>1. <strong>监听信道</strong>：发送前先监听，信道忙则等待<br>2. <strong>发送数据</strong>：信道空闲则发送<br>3. <strong>边发边听</strong>：发送同时检测冲突<br>4. <strong>冲突处理</strong>：<br>&nbsp;&nbsp;- 检测到冲突→立即停止发送<br>&nbsp;&nbsp;- 发送Jam信号（强化冲突）<br>&nbsp;&nbsp;- 执行二进制指数退避算法<br>&nbsp;&nbsp;- 等待后重新监听发送<br><br><strong>要点：</strong><br>• 先听后发，边听边发<br>• 冲突停发，随机重发<br>• 只用于半双工通信",
    "context": "大纲：CSMA/CD"
  },
  {
    "id": "ch3_014",
    "chapter": "ch3",
    "type": "formula",
    "question": "最小帧长计算",
    "answer": "<strong>最小帧长的由来：</strong><br>为了确保发送方在发送完帧之前能检测到冲突<br><br><strong>条件：</strong>帧的发送时间 ≥ 2×传播时延（争用期/碰撞窗口）<br><br><strong>公式：</strong><br><code>最小帧长 = 2 × 传播时延 × 数据传输速率</code><br><code>= 2 × (信道长度/传播速率) × 带宽</code><br><br><strong>以太网标准：</strong><br>• 10Mbps以太网：最小帧长=64B<br>• 争用期=51.2μs<br>• 2×51.2μs×10Mbps = 1024bit = 128B...标准定为64B<br><br><strong>例题：</strong>以太网带宽100Mbps，最大距离2km，传播速率2×10⁸m/s<br>• 传播时延 = 2000/(2×10⁸) = 10μs<br>• 最小帧长 = 2×10μs×100Mbps = 2000bit = 250B",
    "context": "大纲：最小帧长"
  },
  {
    "id": "ch3_015",
    "chapter": "ch3",
    "type": "process",
    "question": "截断二进制指数退避算法",
    "answer": "<strong>截断二进制指数退避算法</strong>：<br><br>CSMA/CD中处理碰撞后的重传策略<br><br><strong>规则</strong>：<br>① 基本退避时间 = 争用期(2τ)，以太网中为<strong>51.2μs</strong><br>② 定义 k = min(重传次数, 10)，即k最大为10（截断）<br>③ 从整数集合 {0, 1, 2, ..., 2^k - 1} 中随机选择 r<br>④ 等待时间 = r × 争用期<br>⑤ 重传<strong>16次</strong>仍不成功→丢弃该帧，向高层报告<br><br><strong>例题</strong>：第3次重传<br>• k = min(3, 10) = 3<br>• 从 {0,1,2,3,4,5,6,7} 中随机选r<br>• 等待时间 = r × 51.2μs<br><br><strong>特点</strong>：<br>• 重传次数越多，随机等待范围越大（退避），降低再次碰撞概率<br>• \"截断\"：k最大为10，等待范围不超过1024个争用期<br>• 适配器发送帧前先侦听，信道空闲则发送，信道忙则持续监听直到空闲",
    "context": "大纲：二进制指数退避"
  },
  {
    "id": "ch3_016",
    "chapter": "ch3",
    "type": "process",
    "question": "CSMA/CA协议与隐蔽站问题",
    "answer": "<strong>CSMA/CA协议</strong>（802.11无线局域网）：<br><br><strong>核心思想</strong>：碰撞检测改为<strong>碰撞避免</strong>，尽量降低碰撞概率<br>无线网络不能边听边发，所以不用CD用CA<br><br><strong>帧间间隔IFS</strong>（三种，从短到长）：<br>• <strong>SIFS</strong>（最短）：分隔一次对话的各帧，如ACK/CTS后的等待<br>• <strong>PIFS</strong>（中等）：PCF方式下使用<br>• <strong>DIFS</strong>（最长）：异步帧竞争时的访问时延<br><br><strong>工作流程</strong>：<br>① 站点侦听信道<br>② 空闲→等待DIFS→发送<br>③ 忙→设置随机退避计时器→信道空闲时倒计时<br>④ 计时器到0→发送整个帧<br>⑤ 收到ACK→发送下一帧；未收到→重传（更大退避范围）<br><br><strong>隐蔽站问题</strong>：A和C都在B范围内但互相不知道，同时向B发送导致碰撞<br><br><strong>RTS/CTS解决隐蔽站</strong>：<br>① A→AP：RTS帧（含源/目的地址+持续时间）<br>② AP→所有：CTS帧（含持续时间）<br>③ B收到CTS后推迟接入，保证A的通信不受干扰<br>④ A→AP：数据帧<br>⑤ AP→A：ACK<br><br><strong>NAV</strong>（网络分配矢量）：其他站收到RTS/CTS后，根据持续时间推迟访问信道<br><br><strong>必须使用退避算法的情况</strong>：<br>① 发送前检测到信道忙 ② 每次重传 ③ 成功发送后连续发下一帧",
    "context": "大纲：CSMA/CA"
  },
  {
    "id": "ch3_017",
    "chapter": "ch3",
    "type": "compare",
    "question": "CSMA/CD与CSMA/CA对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>CSMA/CD</th><th>CSMA/CA</th></tr>\n<tr><td>应用</td><td>有线以太网</td><td>无线局域网(Wi-Fi)</td></tr>\n<tr><td>冲突处理</td><td>检测(Collision Detection)</td><td>避免(Collision Avoidance)</td></tr>\n<tr><td>边发边听</td><td>能（有线信号稳定）</td><td>不能（无线信号衰减大）</td></tr>\n<tr><td>冲突后</td><td>停止发送+Jam+退避</td><td>未收到ACK则退避重传</td></tr>\n<tr><td>RTS/CTS</td><td>不需要</td><td>可选（解决隐蔽站）</td></tr>\n<tr><td>最小帧长</td><td>64B</td><td>无要求</td></tr></table>",
    "context": "大纲：CSMA/CD与CSMA/CA对比"
  },
  {
    "id": "ch3_018",
    "chapter": "ch3",
    "type": "concept",
    "question": "IEEE 802.3以太网概述",
    "answer": "<strong>以太网(Ethernet) = IEEE 802.3标准</strong><br><br><strong>发展历史：</strong><br>• 1973年Xerox发明，后由DEC/Intel/Xerox标准化(DIX)<br>• IEEE 802.3于1983年发布<br><br><strong>核心特征：</strong><br>• 采用CSMA/CD协议<br>• 基带传输<br>• 拓扑：逻辑总线型（早期）→ 星型（现代交换式）<br>• 无连接、不可靠服务（尽最大努力交付）<br><br><strong>以太网提供的是无连接不可靠服务：</strong><br>• 不需要建立连接<br>• 不保证帧一定到达<br>• 差错帧直接丢弃，不重传<br>• 重传由上层协议(TCP)负责",
    "context": "大纲：以太网概述"
  },
  {
    "id": "ch3_019",
    "chapter": "ch3",
    "type": "concept",
    "question": "MAC帧格式（含SVG图示）",
    "answer": "<strong>以太网V2(MAC)帧格式：</strong><br><svg width=\"480\" height=\"70\" viewBox=\"0 0 480 70\"><rect x=\"5\" y=\"5\" width=\"70\" height=\"35\" fill=\"#FFCDD2\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"12\" y=\"27\" font-size=\"10\" font-family=\"monospace\">目的MAC</text><text x=\"18\" y=\"48\" font-size=\"9\">6B</text><rect x=\"75\" y=\"5\" width=\"70\" height=\"35\" fill=\"#FFE0B2\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"82\" y=\"27\" font-size=\"10\" font-family=\"monospace\">源MAC</text><text x=\"93\" y=\"48\" font-size=\"9\">6B</text><rect x=\"145\" y=\"5\" width=\"55\" height=\"35\" fill=\"#C8E6C9\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"152\" y=\"27\" font-size=\"10\" font-family=\"monospace\">类型</text><text x=\"157\" y=\"48\" font-size=\"9\">2B</text><rect x=\"200\" y=\"5\" width=\"175\" height=\"35\" fill=\"#BBDEFB\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"240\" y=\"27\" font-size=\"10\" font-family=\"monospace\">数据</text><text x=\"262\" y=\"48\" font-size=\"9\">46~1500B</text><rect x=\"375\" y=\"5\" width=\"55\" height=\"35\" fill=\"#E1BEE7\" stroke=\"#333\" stroke-width=\"1\"/><text x=\"382\" y=\"27\" font-size=\"10\" font-family=\"monospace\">FCS</text><text x=\"385\" y=\"48\" font-size=\"9\">4B</text></svg><br>\n<strong>各字段说明：</strong><br>• <strong>目的MAC(6B)：</strong>目的站的MAC地址<br>• <strong>源MAC(6B)：</strong>发送站的MAC地址<br>• <strong>类型(2B)：</strong>上层协议类型（0x0800=IP，0x0806=ARP）<br>• <strong>数据(46~1500B)：</strong>上层数据，不足46B需填充<br>• <strong>FCS(4B)：</strong>CRC校验码<br><br><strong>帧长范围：</strong>64~1518B（不含前导码）",
    "context": "大纲：MAC帧格式"
  },
  {
    "id": "ch3_020",
    "chapter": "ch3",
    "type": "concept",
    "question": "MAC地址",
    "answer": "<strong>MAC地址(Media Access Control Address)：</strong><br>也称物理地址、硬件地址<br><br><strong>格式：</strong><br>• 48位(6字节)，通常表示为12个十六进制数<br>• 如：00-1A-2B-3C-4D-5E<br><br><strong>结构：</strong><br>• 前24位：厂商标识(OUI)，由IEEE分配<br>• 后24位：设备标识，由厂商分配<br><br><strong>特殊地址：</strong><br>• <strong>广播地址：</strong>FF-FF-FF-FF-FF-FF（全1）<br>• <strong>组播地址：</strong>第一字节最低位为1<br>• <strong>单播地址：</strong>第一字节最低位为0<br><br><strong>与IP地址的区别：</strong><br>• MAC是物理地址（数据链路层），全球唯一<br>• IP是逻辑地址（网络层），可变化",
    "context": "大纲：MAC地址"
  },
  {
    "id": "ch3_021",
    "chapter": "ch3",
    "type": "concept",
    "question": "以太网速率演进",
    "answer": "<strong>以太网速率发展：</strong><br><br><strong>传统以太网（共享式）：</strong><br>• 10Base5：粗同轴电缆，500m<br>• 10Base2：细同轴电缆，185m<br>• 10Base-T：双绞线，100m，星型拓扑<br>• 10Base-F：光纤<br><br><strong>快速以太网：</strong><br>• 100Base-TX：双绞线，100Mbps<br>• 100Base-FX：光纤<br><br><strong>千兆以太网：</strong><br>• 1000Base-T：双绞线，1Gbps<br>• 1000Base-SX/LX：光纤<br><br><strong>万兆以太网：</strong><br>• 10GBase-T：双绞线，10Gbps<br>• 全双工，不使用CSMA/CD<br><br><strong>趋势：</strong>速率提高10倍，保持帧格式兼容",
    "context": "大纲：以太网发展"
  },
  {
    "id": "ch3_022",
    "chapter": "ch3",
    "type": "concept",
    "question": "IEEE 802.11无线局域网",
    "answer": "<strong>802.11无线局域网(Wi-Fi)：</strong><br><br><strong>架构：</strong><br>• <strong>BSS(基本服务集)：</strong>一个AP覆盖的区域<br>• <strong>ESS(扩展服务集)：</strong>多个BSS通过DS连接<br>• <strong>AP(接入点)：</strong>无线到有线的桥接<br>• <strong>Ad-hoc：</strong>无AP，设备直接通信<br><br><strong>主要标准：</strong><br>• 802.11b：2.4GHz，11Mbps<br>• 802.11a：5GHz，54Mbps<br>• 802.11g：2.4GHz，54Mbps<br>• 802.11n：2.4/5GHz，600Mbps(MIMO)<br>• 802.11ac：5GHz，6.93Gbps<br><br><strong>协议：</strong>CSMA/CA（不是CSMA/CD）",
    "context": "大纲：802.11无线局域网"
  },
  {
    "id": "ch3_023",
    "chapter": "ch3",
    "type": "concept",
    "question": "802.11帧格式",
    "answer": "<strong>802.11 MAC帧格式：</strong><br><br><strong>帧控制字段(2B)：</strong><br>• 协议版本、类型(管理/控制/数据)、子类型<br>• To DS/From DS标志<br>• 重传标志、功率管理标志<br><br><strong>地址字段（最多4个，各6B）：</strong><br>• 地址1：接收地址(RA)<br>• 地址2：发送地址(TA)<br>• 地址3：目的地址(DA)或源地址(SA)<br>• 地址4：用于无线桥接<br><br><strong>与以太网帧区别：</strong><br>• 802.11帧有4个地址字段（以太网2个）<br>• 没有FCS（由物理层处理）...实际有FCS<br>• 帧头更复杂（含持续时间、序列控制等）<br><br><strong>三种帧类型：</strong>管理帧、控制帧、数据帧",
    "context": "大纲：802.11帧格式"
  },
  {
    "id": "ch3_024",
    "chapter": "ch3",
    "type": "concept",
    "question": "RTS帧与CTS帧",
    "answer": "<strong>RTS帧</strong>（Request To Send，20B）：<br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;font-size:13px\"><tr style=\"background:#e3f2fd\"><th>帧控制(2B)</th><th>持续期(2B)</th><th>接收地址(6B)</th><th>发送地址(6B)</th><th>FCS(4B)</th></tr></table><br><strong>CTS帧</strong>（Clear To Send，14B）：<br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;font-size:13px\"><tr style=\"background:#e3f2fd\"><th>帧控制(2B)</th><th>持续期(2B)</th><th>接收地址(6B)</th><th>FCS(4B)</th></tr></table><br><strong>ACK帧</strong>格式同CTS帧<br><br><strong>RTS/CTS的作用</strong>：<br>• 解决隐蔽站问题<br>• 预约信道：其他站收到CTS后推迟接入<br>• RTS碰撞时源站收不到CTS，执行退避算法重传",
    "context": "大纲：RTS/CTS机制"
  },
  {
    "id": "ch3_025",
    "chapter": "ch3",
    "type": "concept",
    "question": "VLAN虚拟局域网",
    "answer": "<strong>VLAN(虚拟局域网)：</strong><br>在逻辑上将一个物理局域网划分为多个广播域<br><br><strong>目的：</strong><br>• 限制广播域范围（减少广播流量）<br>• 提高安全性（不同VLAN隔离）<br>• 灵活管理（不受物理位置限制）<br><br><strong>划分方式：</strong><br>• 基于端口（最常用）<br>• 基于MAC地址<br>• 基于IP子网<br>• 基于协议<br><br><strong>VLAN间通信：</strong><br>• 同一VLAN内可直接通信<br>• 不同VLAN需要通过路由器或三层交换机<br><br><strong>干道链路(Trunk)：</strong><br>交换机之间传输多个VLAN数据的链路，使用802.1Q标记",
    "context": "大纲：VLAN"
  },
  {
    "id": "ch3_026",
    "chapter": "ch3",
    "type": "concept",
    "question": "802.1Q Tag标记（含SVG图示）",
    "answer": "<strong>IEEE 802.1Q VLAN标记：</strong><br>在以太网帧中插入4字节的Tag字段<br><br><svg width=\"480\" height=\"80\" viewBox=\"0 0 480 80\"><rect x=\"5\" y=\"5\" width=\"55\" height=\"30\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"12\" y=\"24\" font-size=\"9\">目的MAC</text><text x=\"18\" y=\"48\" font-size=\"8\">6B</text><rect x=\"60\" y=\"5\" width=\"55\" height=\"30\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"67\" y=\"24\" font-size=\"9\">源MAC</text><text x=\"78\" y=\"48\" font-size=\"8\">6B</text><rect x=\"115\" y=\"5\" width=\"50\" height=\"30\" fill=\"#E8F5E9\" stroke=\"#333\"/><text x=\"120\" y=\"24\" font-size=\"9\">802.1Q</text><text x=\"124\" y=\"48\" font-size=\"8\">0x8100</text><rect x=\"165\" y=\"5\" width=\"50\" height=\"30\" fill=\"#FFF9C4\" stroke=\"#333\"/><text x=\"170\" y=\"24\" font-size=\"9\">TCI</text><text x=\"175\" y=\"48\" font-size=\"8\">2B</text><rect x=\"215\" y=\"5\" width=\"50\" height=\"30\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"222\" y=\"24\" font-size=\"9\">类型</text><text x=\"228\" y=\"48\" font-size=\"8\">2B</text><rect x=\"265\" y=\"5\" width=\"130\" height=\"30\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"300\" y=\"24\" font-size=\"9\">数据</text><text x=\"310\" y=\"48\" font-size=\"8\">46~1500B</text><rect x=\"395\" y=\"5\" width=\"50\" height=\"30\" fill=\"#F5F5F5\" stroke=\"#333\"/><text x=\"402\" y=\"24\" font-size=\"9\">FCS</text><text x=\"408\" y=\"48\" font-size=\"8\">4B</text><text x=\"80\" y=\"70\" font-size=\"9\" fill=\"#666\">← 802.1Q插入的4字节 →</text></svg><br><strong>TCI字段(2B)组成：</strong><br>• <strong>优先级(3bit)：</strong>0~7级<br>• <strong>CFI(1bit)：</strong>规范格式指示<br>• <strong>VLAN ID(12bit)：</strong>0~4095，其中0和4095保留<br><br><strong>注意：</strong>插入Tag后帧长可能超过1518B，最大1522B",
    "context": "大纲：802.1Q标记"
  },
  {
    "id": "ch3_027",
    "chapter": "ch3",
    "type": "process",
    "question": "PPP协议组成与工作流程",
    "answer": "<strong>PPP(Point-to-Point Protocol)点对点协议：</strong><br><br><strong>组成：</strong><br>1. <strong>封装方法：</strong>将IP数据报封装到串行链路<br>2. <strong>链路控制协议LCP：</strong>建立、配置、测试链路<br>3. <strong>网络控制协议NCP：</strong>协商网络层参数（如IP地址）<br><br><strong>工作流程：</strong><br>1. <strong>建立链路：</strong>LCP协商封装格式、认证方式等<br>2. <strong>认证(可选)：</strong>PAP(明文)或CHAP(挑战握手)<br>3. <strong>建立网络：</strong>NCP协商网络层协议参数<br>4. <strong>数据传输</strong><br>5. <strong>释放链路：</strong>LCP关闭连接<br><br><strong>特点：</strong><br>• 点对点，不用CSMA/CD<br>• 面向字节<br>• 只检测差错，不纠正（CRC）",
    "context": "大纲：PPP协议"
  },
  {
    "id": "ch3_028",
    "chapter": "ch3",
    "type": "concept",
    "question": "PPP帧格式（含SVG图示）",
    "answer": "<strong>PPP帧格式：</strong><br><svg width=\"460\" height=\"60\" viewBox=\"0 0 460 60\"><rect x=\"5\" y=\"5\" width=\"45\" height=\"35\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"15\" y=\"27\" font-size=\"10\">标志</text><text x=\"13\" y=\"48\" font-size=\"9\">7E 1B</text><rect x=\"50\" y=\"5\" width=\"45\" height=\"35\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"57\" y=\"27\" font-size=\"10\">地址</text><text x=\"57\" y=\"48\" font-size=\"9\">FF 1B</text><rect x=\"95\" y=\"5\" width=\"45\" height=\"35\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"102\" y=\"27\" font-size=\"10\">控制</text><text x=\"102\" y=\"48\" font-size=\"9\">03 1B</text><rect x=\"140\" y=\"5\" width=\"55\" height=\"35\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"147\" y=\"27\" font-size=\"10\">协议</text><text x=\"150\" y=\"48\" font-size=\"9\">1~2B</text><rect x=\"195\" y=\"5\" width=\"160\" height=\"35\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"245\" y=\"27\" font-size=\"10\">信息(数据)</text><text x=\"250\" y=\"48\" font-size=\"9\">可变长</text><rect x=\"355\" y=\"5\" width=\"50\" height=\"35\" fill=\"#F5F5F5\" stroke=\"#333\"/><text x=\"362\" y=\"27\" font-size=\"10\">FCS</text><text x=\"358\" y=\"48\" font-size=\"9\">2/4B</text><rect x=\"405\" y=\"5\" width=\"45\" height=\"35\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"415\" y=\"27\" font-size=\"10\">标志</text><text x=\"413\" y=\"48\" font-size=\"9\">7E 1B</text></svg><br>\n<strong>字段说明：</strong><br>• <strong>标志(7E)：</strong>帧定界符，固定01111110<br>• <strong>地址(FF)：</strong>固定11111111（点对点无需寻址）<br>• <strong>控制(03)：</strong>固定00000011<br>• <strong>协议：</strong>载荷类型（0x0021=IP，0xC021=LCP）<br>• <strong>信息：</strong>上层数据<br>• <strong>FCS：</strong>CRC校验<br><br><strong>透明传输：</strong>字节填充法，数据中出现7E则转义",
    "context": "大纲：PPP帧格式"
  },
  {
    "id": "ch3_029",
    "chapter": "ch3",
    "type": "concept",
    "question": "HDLC协议",
    "answer": "<strong>HDLC(高级数据链路控制)协议：</strong><br>面向比特的数据链路层协议<br><br><strong>三种站类型：</strong><br>• <strong>主站：</strong>发送命令帧，负责链路控制<br>• <strong>从站：</strong>响应命令帧<br>• <strong>复合站：</strong>既能发命令又能响应<br><br><strong>三种数据传输方式：</strong><br>• <strong>正常响应(NRM)：</strong>主站控制，从站只有被允许才能发送<br>• <strong>异步响应(ARM)：</strong>从站可主动发送<br>• <strong>异步平衡(ABM)：</strong>复合站之间，最常用<br><br><strong>帧类型：</strong><br>• <strong>信息帧(I帧)：</strong>传输数据<br>• <strong>监控帧(S帧)：</strong>流量控制和差错控制<br>• <strong>无编号帧(U帧)：</strong>链路管理<br><br><strong>透明传输：</strong>比特填充法（5个1后插入0）",
    "context": "大纲：HDLC协议"
  },
  {
    "id": "ch3_030",
    "chapter": "ch3",
    "type": "compare",
    "question": "PPP协议与HDLC协议对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>PPP</th><th>HDLC</th></tr>\n<tr><td>传输方式</td><td>面向字节</td><td>面向比特</td></tr>\n<tr><td>透明传输</td><td>字节填充</td><td>比特填充</td></tr>\n<tr><td>差错检测</td><td>CRC(只检错)</td><td>CRC(可纠错)</td></tr>\n<tr><td>确认机制</td><td>无确认(不可靠)</td><td>有确认(可靠)</td></tr>\n<tr><td>协议字段</td><td>有(标识上层协议)</td><td>无</td></tr>\n<tr><td>认证</td><td>支持(PAP/CHAP)</td><td>不支持</td></tr>\n<tr><td>应用</td><td>拨号上网、PPPoe</td><td>广域网</td></tr></table>",
    "context": "大纲：PPP与HDLC对比"
  },
  {
    "id": "ch3_031",
    "chapter": "ch3",
    "type": "concept",
    "question": "网桥（透明网桥与源路由网桥）",
    "answer": "<strong>网桥(Bridge)：</strong>工作在数据链路层，连接不同网段<br><br><strong>透明网桥(Transparent Bridge)：</strong><br>• 即插即用，不需要人工配置<br>• 通过自学习建立转发表<br>• 转发/过滤决策基于MAC地址表<br>• 以太网使用透明网桥<br><br><strong>源路由网桥(Source-Route Bridge)：</strong><br>• 发送方在帧中指定完整路由<br>• 发送方先发送发现帧探路<br>• 接收方返回所有可能路径<br>• 发送方选择最优路径并嵌入帧中<br>• 令牌环网使用源路由网桥<br><br><strong>生成树协议(STP)：</strong><br>多个透明网桥可能形成环路→STP解决环路问题，构建无环的逻辑树",
    "context": "大纲：网桥"
  },
  {
    "id": "ch3_032",
    "chapter": "ch3",
    "type": "process",
    "question": "交换机的自学习算法",
    "answer": "<strong>交换机自学习(Self-Learning)算法：</strong><br><br><strong>初始状态：</strong>交换表(MAC地址表)为空<br><br><strong>学习过程：</strong><br>1. 收到帧后，记录<strong>源MAC地址</strong>和<strong>入端口</strong><br>2. 查找<strong>目的MAC地址</strong>是否在表中<br>3. 若找到且端口不同→从对应端口<strong>转发</strong><br>4. 若找到且端口相同→<strong>丢弃</strong><br>5. 若未找到→<strong>泛洪</strong>（从除入端口外的所有端口发送）<br><br><strong>表项过期：</strong><br>每条记录有生存时间(通常300秒)<br>超时未更新则删除（防止设备移动后旧记录干扰）<br><br><strong>例题：</strong>A→B的帧，A在端口1，B在端口3<br>• 记录：A在端口1<br>• 若B未学到→泛洪到端口2,3,4...<br>• B回应后记录：B在端口3",
    "context": "大纲：交换机自学习"
  },
  {
    "id": "ch3_033",
    "chapter": "ch3",
    "type": "compare",
    "question": "直通交换与存储转发交换",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>直通交换</th><th>存储转发</th></tr>\n<tr><td>转发时机</td><td>收到目的地址即转发</td><td>收到完整帧后转发</td></tr>\n<tr><td>时延</td><td>小（只读6B目的地址）</td><td>大（等整个帧收完）</td></tr>\n<tr><td>差错检测</td><td>不检测（转发错误帧）</td><td>检测FCS（丢弃错误帧）</td></tr>\n<tr><td>缓存需求</td><td>小</td><td>大</td></tr>\n<tr><td>适用场景</td><td>对延迟敏感的网络</td><td>对可靠性要求高的网络</td></tr></table><br><strong>无碎片交换(Cut-Through变种)：</strong>收到64B后转发（过滤冲突碎片）",
    "context": "大纲：交换方式"
  },
  {
    "id": "ch3_034",
    "chapter": "ch3",
    "type": "concept",
    "question": "冲突域与广播域",
    "answer": "<strong>冲突域(Collision Domain)：</strong><br>同一时刻，如果两个站点同时发送会产生冲突的范围<br><br><strong>广播域(Broadcast Domain)：</strong><br>一个站点发送广播帧，能收到该帧的范围<br><br><strong>各设备的隔离能力：</strong><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>设备</th><th>冲突域</th><th>广播域</th></tr>\n<tr><td>集线器(Hub)</td><td>不隔离(同一冲突域)</td><td>不隔离</td></tr>\n<tr><td>交换机(Switch)</td><td>隔离(每端口一个)</td><td>不隔离</td></tr>\n<tr><td>路由器(Router)</td><td>隔离</td><td>隔离</td></tr></table><br><strong>计算公式：</strong><br>• N口交换机：N个冲突域，1个广播域<br>• N口路由器：N个冲突域，N个广播域",
    "context": "大纲：冲突域与广播域"
  },
  {
    "id": "ch3_035",
    "chapter": "ch3",
    "type": "concept",
    "question": "令牌传递与令牌环网",
    "answer": "<strong>令牌传递(Token Passing)：</strong><br>一种确定性的介质访问控制方法<br><br><strong>工作原理：</strong><br>1. 令牌（特殊帧）沿环单向传递<br>2. 想发送的站等待令牌到来<br>3. 捕获令牌，将其改为数据帧发送<br>4. 数据帧沿环传递，目的站复制并标记已收<br>5. 数据帧回到发送站，发送站释放令牌<br>6. 令牌继续传递给下一站<br><br><strong>特点：</strong><br>• 无冲突（同一时刻只有一个站发送）<br>• 确定性延迟（每个站等待时间有上限）<br>• 令牌丢失问题需要处理<br><br><strong>应用：</strong>令牌环网(IEEE 802.5)、FDDI<br><strong>现状：</strong>已被以太网取代",
    "context": "大纲：令牌传递"
  },
  {
    "id": "ch3_036",
    "chapter": "ch3",
    "type": "calc",
    "question": "CRC计算示例",
    "answer": "<strong>例题：</strong>数据M=101001，生成多项式G(x)=x³+x+1（即1011）<br><br><strong>计算过程：</strong><br>1. 数据后补3个0(r=3)：101001<strong>000</strong><br>2. 模2除法（异或）：<br><code>&nbsp;&nbsp;101001000 ÷ 1011</code><br><code>&nbsp;&nbsp;101001000</code><br><code>&nbsp;&nbsp;1011</code><br><code>&nbsp;&nbsp;----</code><br><code>&nbsp;&nbsp;001100</code><br><code>&nbsp;&nbsp;&nbsp;1011</code><br><code>&nbsp;&nbsp;&nbsp;----</code><br><code>&nbsp;&nbsp;&nbsp;01110</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;1011</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;----</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;0101</code>余数=101<br><br>3. 发送帧：101001<strong>101</strong><br>4. 接收方用1011除101001101，余数为0则无错",
    "context": "大纲：CRC计算"
  },
  {
    "id": "ch3_037",
    "chapter": "ch3",
    "type": "calc",
    "question": "海明码计算示例",
    "answer": "<strong>例题：</strong>数据D=1011，求海明码<br><br><strong>步骤1：确定校验位数</strong><br>2^r ≥ m+r+1 → 2^r ≥ 4+r+1<br>r=3: 8≥8 ✓ → 需要3个校验位P1,P2,P4<br><br><strong>步骤2：排列</strong><br>位号：1(P1) 2(P2) 3(D1) 4(P4) 5(D2) 6(D3) 7(D4)<br>数据：P1 P2 1 P4 0 1 1<br><br><strong>步骤3：计算校验位</strong><br>• P1(位号1)校验1,3,5,7 → P1⊕1⊕0⊕1=0 → P1=0<br>• P2(位号2)校验2,3,6,7 → P2⊕1⊕1⊕1=0 → P2=1<br>• P4(位号4)校验4,5,6,7 → P4⊕0⊕1⊕1=0 → P4=0<br><br><strong>结果：</strong>0 1 1 0 0 1 1<br><br><strong>纠错：</strong>若第5位出错→S4S2S1=101=5",
    "context": "大纲：海明码计算"
  },
  {
    "id": "ch3_038",
    "chapter": "ch3",
    "type": "calc",
    "question": "滑动窗口计算示例",
    "answer": "<strong>例题：</strong>序号3bit，GBN协议，窗口大小7<br><br><strong>初始状态：</strong>发送窗口[0,1,2,3,4,5,6]<br><br><strong>过程：</strong><br>1. A发送帧0,1,2,3,4,5,6<br>2. B正确收到帧0,1,2，返回ACK2<br>3. A收到ACK2，窗口滑动到[3,4,5,6,7,0,1]<br>4. A继续发送帧7,0,1...<br><br><strong>若帧3出错：</strong><br>• B丢弃帧3,4,5,6（GBN只按序接收）<br>• B返回ACK2（累积确认，表示2及之前的都收到了）<br>• A超时后重传帧3,4,5,6,7,0,1<br><br><strong>SR协议对比：</strong><br>• B缓存帧4,5,6<br>• A只重传帧3<br>• 效率更高",
    "context": "大纲：滑动窗口计算"
  },
  {
    "id": "ch3_039",
    "chapter": "ch3",
    "type": "calc",
    "question": "以太网争用期与碰撞检测",
    "answer": "<strong>争用期(Collision Window/Contention Slot)：</strong><br>= 2×最大传播时延 = 2τ<br><br><strong>10Mbps以太网：</strong><br>• 最大距离2500m（5段）<br>• 传播时延≈25.5μs<br>• 争用期 = 2×25.5μs ≈ 51.2μs<br>• 51.2μs × 10Mbps = 512bit = 64B（最小帧长）<br><br><strong>计算题：</strong>100Mbps以太网最大距离不变<br>• 争用期不变 = 51.2μs<br>• 最小帧长 = 51.2μs × 100Mbps = 5120bit = 640B<br>• 但标准仍定为64B（缩小了最大距离到约200m）<br><br><strong>关键公式：</strong><br>• 最小帧长 = 2τ × 带宽<br>• 最大距离 = (最小帧长 / 带宽) × 传播速率 / 2",
    "context": "大纲：争用期计算"
  },
  {
    "id": "ch3_040",
    "chapter": "ch3",
    "type": "calc",
    "question": "数据链路层综合计算题",
    "answer": "<strong>综合例题：</strong><br>A和B相距2km，中间用100Mbps以太网连接，传播速率2×10⁸m/s<br><br><strong>(1) 传播时延：</strong><br>τ = 2000/(2×10⁸) = 10μs<br><br><strong>(2) 争用期：</strong><br>2τ = 20μs<br><br><strong>(3) 最小帧长：</strong><br>20μs × 100Mbps = 2000bit = 250B<br><br><strong>(4) 发送1500B帧的发送时延：</strong><br>1500×8/100×10⁶ = 120μs<br><br><strong>(5) 从A到B的总时延：</strong><br>120μs + 10μs = 130μs<br><br><strong>(6) 若用停止等待协议：</strong><br>RTT = 2×10μs = 20μs<br>U = 120/(120+20) ≈ 85.7%",
    "context": "大纲：数据链路层综合计算"
  },
  {
    "id": "ch4_001",
    "chapter": "ch4",
    "type": "concept",
    "question": "网络层的功能",
    "answer": "<strong>网络层</strong>负责将分组从源主机传送到目的主机<br><br><strong>主要功能：</strong><br>1. <strong>路由选择：</strong>确定分组从源到目的的最佳路径<br>2. <strong>分组转发：</strong>将分组从输入端口转到输出端口<br>3. <strong>拥塞控制：</strong>防止网络过载<br><br><strong>两种服务模式：</strong><br>• <strong>虚电路：</strong>面向连接，先建路径再传数据（ATM）<br>• <strong>数据报：</strong>无连接，每分组独立选路（IP）<br><br><strong>关键设计问题：</strong><br>• 网络层是否提供可靠传输？→ IP不提供<br>• 面向连接还是无连接？→ IP选择无连接<br>• 路由选择算法的选择",
    "context": "大纲：网络层功能"
  },
  {
    "id": "ch4_002",
    "chapter": "ch4",
    "type": "concept",
    "question": "SDN软件定义网络",
    "answer": "<strong>SDN(Software-Defined Networking)：</strong><br>将网络的控制平面和数据平面分离<br><br><strong>核心思想：</strong><br>• <strong>控制平面：</strong>由集中式SDN控制器实现路由决策<br>• <strong>数据平面：</strong>交换机只负责按流表转发<br><br><strong>SDN架构：</strong><br>• <strong>SDN控制器：</strong>维护全局网络视图，计算路由<br>• <strong>南向接口：</strong>控制器与交换机通信（如OpenFlow）<br>• <strong>北向接口：</strong>控制器与应用通信<br><br><strong>优点：</strong><br>• 全局视野，路由决策更优<br>• 集中管理，配置灵活<br>• 网络可编程<br><br><strong>缺点：</strong><br>• 控制器是单点故障<br>• 扩展性挑战",
    "context": "大纲：SDN概念"
  },
  {
    "id": "ch4_003",
    "chapter": "ch4",
    "type": "compare",
    "question": "静态路由与动态路由",
    "answer": "<strong>静态路由(Static Routing)：</strong><br>• 管理员手动配置路由表<br>• 适用于小型、简单网络<br>• 不随网络变化自动调整<br>• 优点：安全、可预测、无开销<br>• 缺点：不灵活、管理负担大<br><br><strong>动态路由(Dynamic Routing)：</strong><br>• 路由器通过路由协议自动学习路由<br>• 适用于大型、复杂网络<br>• 网络变化时自动更新路由表<br>• 优点：自适应、易管理<br>• 缺点：消耗带宽和CPU、可能振荡<br><br><strong>默认路由：</strong><br>当路由表中没有匹配项时使用的路由<br>目的地址0.0.0.0/0",
    "context": "大纲：静态与动态路由"
  },
  {
    "id": "ch4_004",
    "chapter": "ch4",
    "type": "process",
    "question": "距离向量算法(Bellman-Ford)",
    "answer": "<strong>距离向量(DV)算法——Bellman-Ford：</strong><br><br><strong>核心思想：</strong>每个路由器维护到各目的的距离向量，定期与邻居交换<br><br><strong>Bellman-Ford方程：</strong><br><code>d_x(y) = min_v{c(x,v) + d_v(y)}</code><br>到y的最短距离=min{经过各邻居v的(链路代价+邻居到y的距离)}<br><br><strong>工作过程：</strong><br>1. 初始化：到直接邻居距离=链路代价，其他=∞<br>2. <strong>定期</strong>将自己的距离向量发送给所有邻居<br>3. 收到邻居DV后，用Bellman-Ford方程更新<br>4. 重复直到收敛<br><br><strong>问题：</strong><br>• <strong>好消息传播快，坏消息传播慢</strong>（Count-to-Infinity）<br>• 解决：毒性逆转(Poisoned Reverse)、最大跳数限制",
    "context": "大纲：距离向量算法"
  },
  {
    "id": "ch4_005",
    "chapter": "ch4",
    "type": "process",
    "question": "链路状态算法(Dijkstra)",
    "answer": "<strong>链路状态(LS)算法——Dijkstra：</strong><br><br><strong>核心思想：</strong>每个路由器获得全网拓扑，独立计算最短路径<br><br><strong>工作过程：</strong><br>1. <strong>发现邻居</strong>：发送Hello包，学习邻居和链路代价<br>2. <strong>测量代价</strong>：确定到各邻居的链路代价<br>3. <strong>构建LSA</strong>：创建链路状态通告（邻居+代价）<br>4. <strong>泛洪LSA</strong>：将LSA发送给所有路由器<br>5. <strong>计算SPF</strong>：用Dijkstra算法计算最短路径树<br><br><strong>Dijkstra算法：</strong><br>• 逐步扩展最短路径树<br>• 每步选择距离源最近的未访问节点<br>• 更新其邻居的距离<br>• 时间复杂度：O(n²)<br><br><strong>特点：</strong>每个路由器有全局视图，收敛快",
    "context": "大纲：链路状态算法"
  },
  {
    "id": "ch4_006",
    "chapter": "ch4",
    "type": "compare",
    "question": "距离向量(DV)与链路状态(LS)对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>距离向量(DV)</th><th>链路状态(LS)</th></tr>\n<tr><td>算法</td><td>Bellman-Ford</td><td>Dijkstra</td></tr>\n<tr><td>信息范围</td><td>只知道邻居信息</td><td>知道全网拓扑</td></tr>\n<tr><td>信息交换</td><td>定期与邻居交换DV</td><td>泛洪LSA到全网</td></tr>\n<tr><td>计算方式</td><td>分布式迭代</td><td>独立计算SPF</td></tr>\n<tr><td>收敛速度</td><td>慢（坏消息传播慢）</td><td>快</td></tr>\n<tr><td>环路问题</td><td>可能产生环路</td><td>不会</td></tr>\n<tr><td>代表协议</td><td>RIP</td><td>OSPF</td></tr>\n<tr><td>适用规模</td><td>小型网络</td><td>大型网络</td></tr></table>",
    "context": "大纲：DV与LS对比"
  },
  {
    "id": "ch4_007",
    "chapter": "ch4",
    "type": "concept",
    "question": "层次路由与自治系统(AS)",
    "answer": "<strong>层次路由(Hierarchical Routing)：</strong><br>将互联网划分为多个自治系统(AS)，简化路由<br><br><strong>自治系统AS：</strong><br>• 一个AS由同一组织管理的一组路由器和网络组成<br>• 每个AS有唯一的ASN(自治系统号)<br>• AS内部使用IGP(内部网关协议)：RIP、OSPF<br>• AS之间使用EGP(外部网关协议)：BGP<br><br><strong>路由类型：</strong><br>• <strong>域内路由(Intra-AS)：</strong>AS内部路由（OSPF、RIP）<br>• <strong>域间路由(Inter-AS)：</strong>AS之间路由（BGP）<br><br><strong>优点：</strong><br>• 减少路由表大小<br>• 减少路由信息传播<br>• 管理自治（各AS可选不同协议）",
    "context": "大纲：层次路由、AS"
  },
  {
    "id": "ch4_008",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv4首部格式（含SVG图示）",
    "answer": "<strong>IPv4首部(20B固定 + 可选)：</strong><br><svg width=\"480\" height=\"120\" viewBox=\"0 0 480 120\"><rect x=\"5\" y=\"5\" width=\"55\" height=\"25\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"10\" y=\"22\" font-size=\"9\">版本(4b)</text><rect x=\"60\" y=\"5\" width=\"55\" height=\"25\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"63\" y=\"22\" font-size=\"9\">首部(4b)</text><rect x=\"115\" y=\"5\" width=\"75\" height=\"25\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"118\" y=\"22\" font-size=\"9\">服务类型(8b)</text><rect x=\"190\" y=\"5\" width=\"105\" height=\"25\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"210\" y=\"22\" font-size=\"9\">总长度(16b)</text><rect x=\"5\" y=\"30\" width=\"75\" height=\"25\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"8\" y=\"47\" font-size=\"9\">标识(16b)</text><rect x=\"80\" y=\"30\" width=\"55\" height=\"25\" fill=\"#FFF9C4\" stroke=\"#333\"/><text x=\"83\" y=\"47\" font-size=\"9\">标志(3b)</text><rect x=\"135\" y=\"30\" width=\"75\" height=\"25\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"138\" y=\"47\" font-size=\"9\">片偏移(13b)</text><rect x=\"210\" y=\"30\" width=\"55\" height=\"25\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"213\" y=\"47\" font-size=\"9\">TTL(8b)</text><rect x=\"5\" y=\"55\" width=\"55\" height=\"25\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"8\" y=\"72\" font-size=\"9\">协议(8b)</text><rect x=\"60\" y=\"55\" width=\"75\" height=\"25\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"63\" y=\"72\" font-size=\"9\">首部校验和</text><rect x=\"135\" y=\"55\" width=\"130\" height=\"25\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"155\" y=\"72\" font-size=\"9\">源IP地址(32b)</text><rect x=\"265\" y=\"55\" width=\"130\" height=\"25\" fill=\"#FFF9C4\" stroke=\"#333\"/><text x=\"285\" y=\"72\" font-size=\"9\">目的IP地址(32b)</text><text x=\"5\" y=\"100\" font-size=\"9\" fill=\"#666\">← 4B →|← 4B →|← 4B →|← 4B →|← 4B → (每行32bit)</text></svg>",
    "context": "大纲：IPv4首部"
  },
  {
    "id": "ch4_009",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv4首部关键字段详解",
    "answer": "<strong>关键字段：</strong><br><br><strong>版本(4bit)：</strong>IP版本号，IPv4=4<br><br><strong>首部长度(4bit)：</strong>以4B为单位，最小5（20B），最大15（60B）<br><br><strong>总长度(16bit)：</strong>首部+数据，最大65535B<br><br><strong>标识(16bit)：</strong>同一数据报的所有分片共享同一标识<br><br><strong>标志(3bit)：</strong>MF=1表示后面还有分片，DF=1表示禁止分片<br><br><strong>片偏移(13bit)：</strong>以8B为单位，表示该分片在原数据报中的位置<br><br><strong>TTL(8bit)：</strong>每经过一个路由器减1，为0则丢弃（防止无限循环）<br><br><strong>协议(8bit)：</strong>上层协议（6=TCP, 17=UDP, 1=ICMP）<br><br><strong>首部校验和(16bit)：</strong>只校验首部（不校验数据）",
    "context": "大纲：IPv4首部字段"
  },
  {
    "id": "ch4_010",
    "chapter": "ch4",
    "type": "concept",
    "question": "IP地址分类(A/B/C/D/E类)",
    "answer": "<strong>IP地址分类：</strong><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>类别</th><th>前缀</th><th>网络号</th><th>主机号</th><th>范围</th></tr>\n<tr><td>A类</td><td>0</td><td>8bit</td><td>24bit</td><td>1.0.0.0~126.255.255.255</td></tr>\n<tr><td>B类</td><td>10</td><td>16bit</td><td>16bit</td><td>128.0.0.0~191.255.255.255</td></tr>\n<tr><td>C类</td><td>110</td><td>24bit</td><td>8bit</td><td>192.0.0.0~223.255.255.255</td></tr>\n<tr><td>D类</td><td>1110</td><td>组播地址</td><td>-</td><td>224.0.0.0~239.255.255.255</td></tr>\n<tr><td>E类</td><td>1111</td><td>保留</td><td>-</td><td>240.0.0.0~255.255.255.255</td></tr></table><br><strong>每类可用主机数：</strong><br>A: 2²⁴-2=16777214, B: 2¹⁶-2=65534, C: 2⁸-2=254",
    "context": "大纲：IP地址分类"
  },
  {
    "id": "ch4_011",
    "chapter": "ch4",
    "type": "concept",
    "question": "特殊IP地址",
    "answer": "<strong>特殊IP地址：</strong><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>地址</th><th>含义</th></tr>\n<tr><td>0.0.0.0</td><td>本网络本主机（启动时）</td></tr>\n<tr><td>255.255.255.255</td><td>本网络广播（受限广播）</td></tr>\n<tr><td>网络号.255.255.255</td><td>特定网络广播</td></tr>\n<tr><td>127.x.x.x</td><td>环回地址（本地测试）</td></tr>\n<tr><td>10.0.0.0/8</td><td>A类私有地址</td></tr>\n<tr><td>172.16.0.0/12</td><td>B类私有地址</td></tr>\n<tr><td>192.168.0.0/16</td><td>C类私有地址</td></tr>\n<tr><td>169.254.0.0/16</td><td>链路本地地址(DHCP失败)</td></tr></table><br><strong>注意：</strong>主机号全0表示网络地址，全1表示广播地址，都不能分配给主机",
    "context": "大纲：特殊IP地址"
  },
  {
    "id": "ch4_012",
    "chapter": "ch4",
    "type": "concept",
    "question": "子网划分",
    "answer": "<strong>子网划分(Subnetting)：</strong><br>将一个大网络划分为多个小的子网<br><br><strong>方法：</strong><br>从主机号中借用若干位作为子网号<br><br><strong>子网掩码(Subnet Mask)：</strong><br>• 网络号和子网号对应位为1，主机号对应位为0<br>• 如：255.255.255.192 = /26<br>• IP地址 AND 子网掩码 = 网络地址<br><br><strong>例题：</strong>192.168.1.0/26划分<br>• 借2位主机号作为子网号<br>• 每个子网有2⁶=64个地址，可用62个主机<br>• 子网1: 192.168.1.0/26 (可用1~62)<br>• 子网2: 192.168.1.64/26 (可用65~126)<br>• 子网3: 192.168.1.128/26 (可用129~190)<br>• 子网4: 192.168.1.192/26 (可用193~254)",
    "context": "大纲：子网划分"
  },
  {
    "id": "ch4_013",
    "chapter": "ch4",
    "type": "concept",
    "question": "CIDR无类别域间路由",
    "answer": "<strong>CIDR(Classless Inter-Domain Routing)：</strong><br>消除传统分类地址的限制，使用任意长度前缀<br><br><strong>记法：</strong>a.b.c.d/n（n为前缀长度）<br>如：200.10.0.0/21<br><br><strong>特点：</strong><br>• 不再区分A/B/C类<br>• 网络前缀可以是任意长度<br>• 路由聚合：多个路由合并为一个<br><br><strong>路由聚合(Route Aggregation)：</strong><br>将多个子网合并为一个超网<br>如：200.10.0.0/24 和 200.10.1.0/24 可聚合为 200.10.0.0/23<br><br><strong>最长前缀匹配：</strong><br>路由查找时，选择匹配前缀最长的条目<br>如：目的192.168.1.1<br>• 192.168.0.0/16 匹配<br>• 192.168.1.0/24 更精确匹配→选这个",
    "context": "大纲：CIDR"
  },
  {
    "id": "ch4_014",
    "chapter": "ch4",
    "type": "concept",
    "question": "路由聚合",
    "answer": "<strong>路由聚合(Route Aggregation/Supernetting)：</strong><br>将多个连续的子网合并为一个更大的地址块<br><br><strong>方法：</strong><br>找到共同前缀，缩短前缀长度<br><br><strong>例题：</strong>聚合以下4个子网：<br>• 192.168.000.000/24 = 11000000.10101000.00000000.00000000<br>• 192.168.001.000/24 = 11000000.10101000.00000001.00000000<br>• 192.168.002.000/24 = 11000000.10101000.00000010.00000000<br>• 192.168.003.000/24 = 11000000.10101000.00000011.00000000<br>共同前缀22位：11000000.10101000.000000<br>聚合结果：192.168.0.0/22<br><br><strong>好处：</strong><br>• 减小路由表<br>• 减少路由更新开销<br>• 提高查找效率",
    "context": "大纲：路由聚合"
  },
  {
    "id": "ch4_015",
    "chapter": "ch4",
    "type": "calc",
    "question": "子网划分综合计算",
    "answer": "<strong>例题：</strong>某单位分配了192.168.10.0/24，需要划分为5个子网，每个至少20台主机<br><br><strong>步骤1：确定子网位数</strong><br>需要≥5个子网→至少3位(2³=8个子网)<br><br><strong>步骤2：确定主机位数</strong><br>每个子网至少20台主机<br>主机位 = 24-3-前缀长度...<br>8-3=5位主机→2⁵-2=30≥20 ✓<br>子网掩码：/27 (255.255.255.224)<br><br><strong>步骤3：划分子网</strong><br>子网1: 192.168.10.0/27 (主机1~30)<br>子网2: 192.168.10.32/27 (主机33~62)<br>子网3: 192.168.10.64/27 (主机65~94)<br>子网4: 192.168.10.96/27 (主机97~126)<br>子网5: 192.168.10.128/27 (主机129~158)",
    "context": "大纲：子网划分计算"
  },
  {
    "id": "ch4_016",
    "chapter": "ch4",
    "type": "calc",
    "question": "CIDR聚合计算",
    "answer": "<strong>例题：</strong>将以下4个CIDR地址块聚合：<br>• 206.1.0.0/22<br>• 206.1.4.0/22<br>• 206.1.8.0/22<br>• 206.1.12.0/22<br><br><strong>分析：</strong><br>206.1.00000000.00000000/22<br>206.1.00000100.00000000/22<br>206.1.00001000.00000000/22<br>206.1.00001100.00000000/22<br><br>共同前缀：206.1.0000（前20位相同）<br>聚合结果：<strong>206.1.0.0/20</strong><br><br><strong>验证：</strong>/20覆盖2¹²=4096个地址<br>4个/22各1024个地址，共4096 ✓<br><br><strong>注意：</strong>聚合要求地址连续且数量为2的幂次",
    "context": "大纲：CIDR聚合计算"
  },
  {
    "id": "ch4_017",
    "chapter": "ch4",
    "type": "concept",
    "question": "NAT网络地址转换",
    "answer": "<strong>NAT(Network Address Translation)：</strong><br>将私有IP地址转换为公有IP地址<br><br><strong>目的：</strong><br>• 解决IPv4地址不足<br>• 隐藏内部网络结构（安全）<br><br><strong>NAPT(PAT)：</strong><br>不仅转换IP地址，还转换端口号<br>多个内部主机可共享一个公网IP<br><br><strong>NAT转换表：</strong><br>（源IP:源端口）↔（NAT IP:新端口）<br><br><strong>优缺点：</strong><br>• 优点：节省IP地址、安全性<br>• 缺点：破坏端到端原则、影响P2P应用<br>• 位于传输层和网络层之间（争议）<br><br><strong>NAT穿透：</strong>STUN、TURN、UPnP等技术解决",
    "context": "大纲：NAT"
  },
  {
    "id": "ch4_018",
    "chapter": "ch4",
    "type": "process",
    "question": "ARP地址解析协议详解",
    "answer": "<strong>ARP(Address Resolution Protocol)：</strong><br>将IP地址解析为MAC地址<br><br><strong>工作过程：</strong><br>1. 主机A要发给同一子网的主机B<br>2. A查ARP缓存，看有没有B的MAC<br>3. 若没有，A广播ARP请求（目的MAC=FF-FF-FF-FF-FF-FF）<br>4. 所有主机收到，只有B回复ARP响应（单播）<br>5. A收到响应后更新ARP缓存<br><br><strong>跨子网ARP：</strong><br>若目的不在同一子网，ARP解析的是<strong>网关(路由器)的MAC地址</strong><br><br><strong>代理ARP(Proxy ARP)：</strong><br>路由器代替目的主机回复ARP<br>• 适用于不支持子网划分的主机<br>• 路由器用自己的MAC回复",
    "context": "大纲：ARP协议"
  },
  {
    "id": "ch4_019",
    "chapter": "ch4",
    "type": "process",
    "question": "DHCP动态主机配置协议(DORA)",
    "answer": "<strong>DHCP(Dynamic Host Configuration Protocol)：</strong><br>自动为主机分配IP地址和其他网络参数<br><br><strong>DORA过程：</strong><br>1. <strong>DHCP Discover</strong>（广播）：客户端寻找DHCP服务器<br>2. <strong>DHCP Offer</strong>（广播/单播）：服务器提供IP地址<br>3. <strong>DHCP Request</strong>（广播）：客户端请求该IP<br>4. <strong>DHCP ACK</strong>（广播/单播）：服务器确认分配<br><br><strong>分配的信息：</strong><br>• IP地址、子网掩码、默认网关<br>• DNS服务器地址<br>• 租约时间<br><br><strong>其他报文：</strong><br>• DHCP NAK：拒绝<br>• DHCP Release：释放IP<br>• DHCP Inform：客户端已有IP，请求其他配置",
    "context": "大纲：DHCP"
  },
  {
    "id": "ch4_020",
    "chapter": "ch4",
    "type": "concept",
    "question": "ICMP网际控制报文协议",
    "answer": "<strong>ICMP(Internet Control Message Protocol)：</strong><br>网络层协议，用于报告错误和交换控制信息<br><br><strong>差错报告报文：</strong><br>• <strong>终点不可达：</strong>路由器无法交付分组<br>• <strong>时间超过：</strong>TTL=0或重组超时<br>• <strong>参数问题：</strong>首部字段有误<br>• <strong>源点抑制(已弃用)：</strong>拥塞控制<br>• <strong>改变路由(重定向)：</strong>建议使用更好的路由<br><br><strong>询问报文：</strong><br>• <strong>回送请求/回答：</strong>Ping命令<br>• <strong>时间戳请求/回答：</strong>时间同步<br><br><strong>不发送ICMP差错的情况：</strong><br>• 对ICMP差错报文不再发<br>• 对第一个分片的后续分片不发<br>• 对多播分组不发",
    "context": "大纲：ICMP协议"
  },
  {
    "id": "ch4_021",
    "chapter": "ch4",
    "type": "compare",
    "question": "Ping与Traceroute",
    "answer": "<strong>Ping命令：</strong><br>• 使用ICMP回送请求和回答报文<br>• 测试目的主机是否可达<br>• 测量往返时间RTT<br>• 发送请求→目的返回回答<br><br><strong>Traceroute命令：</strong><br>• 使用ICMP时间超过报文<br>• 追踪到目的主机的路径（经过的路由器）<br>• 逐步增加TTL值(1,2,3...)<br>• 每个路由器TTL=0时返回ICMP时间超过<br>• 目的主机返回ICMP终点不可达<br><br><strong>对比：</strong><br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>Ping</th><th>Traceroute</th></tr>\n<tr><td>协议</td><td>ICMP回送</td><td>ICMP时间超过</td></tr>\n<tr><td>功能</td><td>可达性测试</td><td>路径追踪</td></tr></table>",
    "context": "大纲：Ping与Traceroute"
  },
  {
    "id": "ch4_022",
    "chapter": "ch4",
    "type": "process",
    "question": "RIP路由信息协议详解",
    "answer": "<strong>RIP(Routing Information Protocol)：</strong><br>基于距离向量算法的内部网关协议<br><br><strong>核心规则：</strong><br>• 以<strong>跳数</strong>为度量（最大15跳，16=不可达）<br>• 每<strong>30秒</strong>与邻居交换完整路由表<br>• 使用<strong>Bellman-Ford</strong>算法更新<br><br><strong>关键机制：</strong><br>• <strong>毒性逆转：</strong>从某接口学到的路由，从该接口通告时设为16跳<br>• <strong>水平分割：</strong>不从学到路由的接口通告回去<br>• <strong>触发更新：</strong>路由变化时立即通告<br><br><strong>缺点：</strong><br>• 最大15跳，限制网络规模<br>• 收敛慢（好消息传播快，坏消息传播慢）<br>• 定期广播消耗带宽<br>• 适用于小型网络",
    "context": "大纲：RIP协议"
  },
  {
    "id": "ch4_023",
    "chapter": "ch4",
    "type": "process",
    "question": "OSPF协议详解（含区域与5种分组）",
    "answer": "<strong>OSPF(开放最短路径优先)：</strong><br>基于链路状态算法的内部网关协议<br><br><strong>核心特点：</strong><br>• 使用<strong>Dijkstra</strong>算法计算最短路径<br>• 度量：链路代价（带宽的倒数）<br>• 收敛快，支持负载均衡<br>• 支持CIDR和VLSM<br><br><strong>5种分组类型：</strong><br>1. <strong>Hello：</strong>发现和维护邻居（每10秒发一次）<br>2. <strong>Database Description(DBD)：</strong>数据库摘要<br>3. <strong>Link State Request(LSR)：</strong>请求特定LSA<br>4. <strong>Link State Update(LSU)：</strong>发送LSA<br>5. <strong>Link State Ack(LSAck)：</strong>确认LSA<br><br><strong>OSPF区域：</strong><br>• 将AS划分为多个Area<br>• 减少LSA泛洪范围<br>• Area 0(骨干区域)必须存在",
    "context": "大纲：OSPF协议"
  },
  {
    "id": "ch4_024",
    "chapter": "ch4",
    "type": "concept",
    "question": "OSPF区域类型",
    "answer": "<strong>OSPF路由器类型：</strong><br>• <strong>内部路由器：</strong>所有接口在同一区域<br>• <strong>区域边界路由器(ABR)：</strong>连接多个区域<br>• <strong>骨干路由器：</strong>至少一个接口在Area 0<br>• <strong>自治系统边界路由器(ASBR)：</strong>连接外部AS<br><br><strong>OSPF区域类型：</strong><br>• <strong>标准区域：</strong>接受所有LSA<br>• <strong>骨干区域(Area 0)：</strong>所有区域必须连接到骨干<br>• <strong>末梢区域(Stub)：</strong>不接受外部AS的LSA<br>• <strong>完全末梢区域(Totally Stubby)：</strong>只接收默认路由<br>• <strong>NSSA：</strong>允许有限的外部LSA<br><br><strong>LSA类型：</strong><br>1类(路由器)、2类(网络)、3类(汇总)、4类(ASBR汇总)、5类(外部)",
    "context": "大纲：OSPF区域"
  },
  {
    "id": "ch4_025",
    "chapter": "ch4",
    "type": "process",
    "question": "BGP边界网关协议详解",
    "answer": "<strong>BGP(Border Gateway Protocol)：</strong><br>唯一的域间路由协议（AS之间）<br><br><strong>核心特点：</strong><br>• 路径向量协议（不是DV也不是LS）<br>• 基于策略的路由（不仅仅看代价）<br>• 使用TCP连接（端口179）<br><br><strong>两种类型：</strong><br>• <strong>eBGP：</strong>不同AS之间的BGP<br>• <strong>iBGP：</strong>同一AS内部的BGP<br><br><strong>BGP报文：</strong><br>• OPEN：建立BGP连接<br>• UPDATE：通告/撤销路由<br>• KEEPALIVE：维持连接<br>• NOTIFICATION：报告错误<br><br><strong>路径属性：</strong><br>AS_PATH：经过的AS列表（防环路）<br>NEXT_HOP：下一跳IP<br>LOCAL_PREF：本地优先级",
    "context": "大纲：BGP协议"
  },
  {
    "id": "ch4_026",
    "chapter": "ch4",
    "type": "compare",
    "question": "RIP、OSPF与BGP三协议对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>RIP</th><th>OSPF</th><th>BGP</th></tr>\n<tr><td>类型</td><td>IGP</td><td>IGP</td><td>EGP</td></tr>\n<tr><td>算法</td><td>距离向量</td><td>链路状态</td><td>路径向量</td></tr>\n<tr><td>度量</td><td>跳数</td><td>链路代价</td><td>策略+路径</td></tr>\n<tr><td>传输</td><td>UDP 520</td><td>IP(协议89)</td><td>TCP 179</td></tr>\n<tr><td>更新</td><td>定期30秒</td><td>触发+周期</td><td>触发</td></tr>\n<tr><td>规模</td><td>小型</td><td>大型</td><td>互联网</td></tr>\n<tr><td>收敛</td><td>慢</td><td>快</td><td>中等</td></tr>\n<tr><td>最大跳数</td><td>15</td><td>无限制</td><td>无限制</td></tr></table>",
    "context": "大纲：三种路由协议对比"
  },
  {
    "id": "ch4_027",
    "chapter": "ch4",
    "type": "compare",
    "question": "OSPF与BGP对比",
    "answer": "<strong>OSPF与BGP的关键区别：</strong><br><br><strong>使用场景不同：</strong><br>• OSPF：AS内部路由（域内）<br>• BGP：AS之间路由（域间）<br><br><strong>算法不同：</strong><br>• OSPF：链路状态（Dijkstra），找最短路径<br>• BGP：路径向量，基于策略选路<br><br><strong>传输不同：</strong><br>• OSPF：直接用IP协议<br>• BGP：用TCP连接<br><br><strong>策略性：</strong><br>• OSPF：纯技术决策（最小代价）<br>• BGP：可配置策略（商业、政治因素）<br><br><strong>关系：</strong><br>• OSPF为BGP提供内部路由信息<br>• BGP利用OSPF的下一跳可达性<br>• ASBR同时运行OSPF和BGP",
    "context": "大纲：OSPF与BGP对比"
  },
  {
    "id": "ch4_028",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv6的主要特点",
    "answer": "<strong>IPv6的主要改进：</strong><br><br><strong>1. 更大的地址空间：</strong>128位（vs IPv4的32位）<br><br><strong>2. 简化的首部：</strong><br>• 固定40B首部（vs IPv4的20~60B）<br>• 去掉了首部校验和<br>• 去掉了分片字段（只在源端分片）<br><br><strong>3. 改进的扩展和选项：</strong><br>• 用扩展首部代替选项字段<br>• 路由器不处理扩展首部（提高效率）<br><br><strong>4. 支持即插即用：</strong><br>• 自动配置地址<br>• 不需要DHCP<br><br><strong>5. 安全性：</strong><br>• 内置IPsec支持<br><br><strong>6. 更好的QoS：</strong><br>• 流标签字段支持实时应用",
    "context": "大纲：IPv6特点"
  },
  {
    "id": "ch4_029",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv6地址表示",
    "answer": "<strong>IPv6地址表示方法：</strong><br><br><strong>基本格式：</strong>8组4位十六进制数，冒号分隔<br>如：2001:0DB8:0000:0000:0000:0000:0000:0001<br><br><strong>缩写规则：</strong><br>1. <strong>省略前导零：</strong>每组前导0可省略<br>0DB8 → DB8, 0000 → 0<br><br>2. <strong>双冒号省略：</strong>连续全0组可用::替代（只能用一次）<br>2001:DB8::1<br><br><strong>地址前缀：</strong>用/n表示前缀长度<br>如：2001:DB8::/32<br><br><strong>常见地址：</strong><br>• ::1 → 环回地址（相当于127.0.0.1）<br>• :: → 未指定地址（相当于0.0.0.0）<br>• FE80::/10 → 链路本地地址<br>• FC00::/7 → 唯一本地地址（私有）",
    "context": "大纲：IPv6地址表示"
  },
  {
    "id": "ch4_030",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv6地址类型",
    "answer": "<strong>IPv6地址类型：</strong><br><br><strong>1. 单播(Unicast)：</strong><br>• <strong>全球单播：</strong>2000::/3，全球可路由<br>• <strong>链路本地：</strong>FE80::/10，仅链路内有效<br>• <strong>唯一本地：</strong>FC00::/7，类似IPv4私有地址<br>• <strong>环回地址：</strong>::1<br><br><strong>2. 组播(Multicast)：</strong><br>• FF00::/8<br>• 替代了IPv4的广播<br>• FF02::1 = 所有节点<br>• FF02::2 = 所有路由器<br><br><strong>3. 任播(Anycast)：</strong><br>• 一组接口的地址（通常属于不同节点）<br>• 发送给最近的一个<br>• IPv6新增<br><br><strong>注意：</strong>IPv6取消了广播地址，用组播替代",
    "context": "大纲：IPv6地址类型"
  },
  {
    "id": "ch4_031",
    "chapter": "ch4",
    "type": "concept",
    "question": "IPv4到IPv6过渡技术",
    "answer": "<strong>过渡技术：</strong><br><br><strong>1. 双栈(Dual Stack)：</strong><br>• 设备同时运行IPv4和IPv6<br>• 根据目的地址选择协议栈<br>• 最基本的过渡方式<br><br><strong>2. 隧道(Tunneling)：</strong><br>• 将IPv6封装在IPv4数据报中传输<br>• 隧道两端设备同时支持两种协议<br>• 如：6to4隧道、ISATAP隧道<br><br><strong>3. 翻译(Translation)：</strong><br>• NAT64/DNS64：IPv6与IPv4互通<br>• 将IPv6报文转换为IPv4报文<br>• 有状态和无状态两种<br><br><strong>过渡策略：</strong><br>先双栈→再隧道→最终全面IPv6<br>IPv6不向后兼容IPv4",
    "context": "大纲：IPv6过渡技术"
  },
  {
    "id": "ch4_032",
    "chapter": "ch4",
    "type": "compare",
    "question": "IPv4与IPv6对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>IPv4</th><th>IPv6</th></tr>\n<tr><td>地址长度</td><td>32bit</td><td>128bit</td></tr>\n<tr><td>首部长度</td><td>可变(20~60B)</td><td>固定(40B)</td></tr>\n<tr><td>首部校验和</td><td>有</td><td>无(由上层处理)</td></tr>\n<tr><td>分片</td><td>路由器和源端</td><td>仅源端</td></tr>\n<tr><td>广播</td><td>支持</td><td>取消(用组播)</td></tr>\n<tr><td>ARP</td><td>需要</td><td>用NDP替代</td></tr>\n<tr><td>DHCP</td><td>需要</td><td>可自动配置</td></tr>\n<tr><td>IPsec</td><td>可选</td><td>内置支持</td></tr>\n<tr><td>QoS</td><td>TOS字段</td><td>流标签</td></tr></table>",
    "context": "大纲：IPv4与IPv6对比"
  },
  {
    "id": "ch4_033",
    "chapter": "ch4",
    "type": "concept",
    "question": "IP组播",
    "answer": "<strong>IP组播(Multicast)：</strong><br>将数据报发送给一组主机（D类地址224.0.0.0~239.255.255.255）<br><br><strong>与单播/广播对比：</strong><br>• 单播：一对一<br>• 广播：一对所有<br>• 组播：一对多（组内成员）<br><br><strong>IGMP(因特网组管理协议)：</strong><br>• 主机加入/离开组播组<br>• 路由器查询组成员<br><br><strong>组播路由协议：</strong><br>• <strong>DVMRP：</strong>基于距离向量<br>• <strong>MOSPF：</strong>OSPF的扩展<br>• <strong>PIM-SM：</strong>稀疏模式，最常用<br>• <strong>PIM-DM：</strong>密集模式<br><br><strong>应用场景：</strong>视频会议、IPTV、在线直播",
    "context": "大纲：IP组播"
  },
  {
    "id": "ch4_034",
    "chapter": "ch4",
    "type": "concept",
    "question": "移动IP",
    "answer": "<strong>移动IP：</strong>主机在不同网络间移动时保持IP连接<br><br><strong>关键术语：</strong><br>• <strong>家乡代理(HA)：</strong>家乡网络的路由器<br>• <strong>外地代理(FA)：</strong>外地网络的路由器<br>• <strong>家乡地址：</strong>主机的永久IP地址<br>• <strong>转交地址(CoA)：</strong>在外地网络的临时地址<br><br><strong>工作过程：</strong><br>1. 主机在家乡网络，正常通信<br>2. 主机移动到外地网络，获得转交地址<br>3. 向家乡代理注册转交地址<br>4. 家乡代理截获发给主机的分组<br>5. 家乡代理通过隧道将分组转发给主机<br>6. 主机直接回复给通信方（三角路由）<br><br><strong>优化：</strong>通信方直接用转交地址发给主机（优化路由）",
    "context": "大纲：移动IP"
  },
  {
    "id": "ch4_035",
    "chapter": "ch4",
    "type": "concept",
    "question": "路由器的组成与功能",
    "answer": "<strong>路由器组成：</strong><br><br><strong>1. 输入端口：</strong><br>• 物理层：信号接收<br>• 数据链路层：帧解封装<br>• 查找/转发：查路由表决定输出端口<br><br><strong>2. 交换结构：</strong><br>• 将分组从输入端口传到输出端口<br>• 三种实现：内存交换、总线交换、交叉开关<br><br><strong>3. 输出端口：</strong><br>• 缓存队列管理<br>• 调度选择（FIFO、优先级等）<br>• 数据链路层封装和物理层发送<br><br><strong>4. 路由处理器：</strong><br>• 运行路由协议(RIP/OSPF/BGP)<br>• 维护路由表和转发表<br>• 处理ICMP等控制报文",
    "context": "大纲：路由器组成"
  },
  {
    "id": "ch4_036",
    "chapter": "ch4",
    "type": "process",
    "question": "路由表与分组转发",
    "answer": "<strong>路由表结构：</strong><br>每条记录包含：目的网络、子网掩码、下一跳、接口<br><br><strong>转发过程：</strong><br>1. 提取目的IP地址<br>2. 用子网掩码逐条匹配路由表<br>3. 使用<strong>最长前缀匹配</strong>原则<br>4. 找到匹配项→转发到对应接口/下一跳<br>5. 无匹配→使用默认路由(0.0.0.0/0)<br>6. 无默认路由→丢弃，发ICMP差错<br><br><strong>例题：</strong>目的IP=192.168.1.100<br>路由表：<br>• 192.168.0.0/16 → 接口0<br>• 192.168.1.0/24 → 接口1<br>• 192.168.1.96/27 → 接口2<br>匹配/27最长→从接口2转发",
    "context": "大纲：路由表转发"
  },
  {
    "id": "ch4_037",
    "chapter": "ch4",
    "type": "compare",
    "question": "路由器、交换机、集线器对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>集线器</th><th>交换机</th><th>路由器</th></tr>\n<tr><td>层次</td><td>物理层</td><td>数据链路层</td><td>网络层</td></tr>\n<tr><td>寻址</td><td>无</td><td>MAC地址</td><td>IP地址</td></tr>\n<tr><td>转发方式</td><td>广播</td><td>单播/泛洪</td><td>路由选择</td></tr>\n<tr><td>冲突域</td><td>1个(所有端口)</td><td>每端口1个</td><td>每端口1个</td></tr>\n<tr><td>广播域</td><td>1个</td><td>1个</td><td>每端口1个</td></tr>\n<tr><td>安全性</td><td>无</td><td>有限</td><td>较好</td></tr>\n<tr><td>价格</td><td>最低</td><td>中等</td><td>最高</td></tr></table>",
    "context": "大纲：三种设备对比"
  },
  {
    "id": "ch4_038",
    "chapter": "ch4",
    "type": "process",
    "question": "IP分片与重组",
    "answer": "<strong>IP分片(Fragmentation)：</strong><br>当IP数据报长度超过链路MTU时需要分片<br><br><strong>分片规则：</strong><br>• 每个分片都有IP首部<br>• 分片的数据部分必须是8B的倍数（除最后一个）<br>• 所有分片共享相同的标识<br>• MF=1表示还有后续分片<br>• 片偏移以8B为单位<br><br><strong>重组：</strong>只在目的主机进行（中间路由器不重组）<br><br><strong>例题：</strong>4000B数据报(20B首部)，MTU=1500B<br>• 分片1：首部20B+数据1480B，偏移0，MF=1<br>• 分片2：首部20B+数据1480B，偏移185(1480/8)，MF=1<br>• 分片3：首部20B+数据1040B，偏移370(2960/8)，MF=0",
    "context": "大纲：IP分片重组"
  },
  {
    "id": "ch4_039",
    "chapter": "ch4",
    "type": "calc",
    "question": "408真题：子网划分",
    "answer": "<strong>408真题：</strong>某网络的IP地址空间为192.168.1.0/24，使用子网掩码255.255.255.128划分子网。<br><br><strong>求解：</strong><br>子网掩码255.255.255.128 = /25<br>• 借1位作为子网号<br>• 每个子网2⁷=128个地址，可用126个主机<br><br><strong>子网1：</strong>192.168.1.0/25<br>范围：192.168.1.0~127<br>可用主机：192.168.1.1~126<br><br><strong>子网2：</strong>192.168.1.128/25<br>范围：192.168.1.128~255<br>可用主机：192.168.1.129~254<br><br><strong>主机192.168.1.65：</strong><br>65 AND 128 = 0 → 属于子网1<br>网络地址：192.168.1.0<br>广播地址：192.168.1.127",
    "context": "408真题：子网划分计算"
  },
  {
    "id": "ch4_040",
    "chapter": "ch4",
    "type": "calc",
    "question": "408真题：CIDR路由聚合",
    "answer": "<strong>408真题：</strong>路由器R的路由表中有以下表项：<br>• 192.168.1.0/24<br>• 192.168.2.0/24<br>• 192.168.3.0/24<br>• 192.168.4.0/24<br><br><strong>求最大聚合：</strong><br>192.168.00000001.00000000/24<br>192.168.00000010.00000000/24<br>192.168.00000011.00000000/24<br>192.168.00000100.00000000/24<br><br>分析第3字节：<br>1=00000001, 2=00000010, 3=00000011, 4=00000100<br>共同前缀：00000（5位，从最高位开始）<br>但1,2,3只有低2位不同：01,10,11<br>1,2,3可聚合为192.168.0.0/22<br>4需要单独一条192.168.4.0/24<br><br><strong>或者：</strong>如果题目允许聚合为192.168.0.0/21（覆盖0~7），则4条可合并",
    "context": "408真题：CIDR聚合"
  },
  {
    "id": "ch4_041",
    "chapter": "ch4",
    "type": "process",
    "question": "IP分组转发全过程",
    "answer": "<strong>完整IP转发过程：</strong><br><br>主机A(192.168.1.10) → 主机B(10.0.0.20)（跨网络）<br><br><strong>步骤：</strong><br>1. A判断B不在同一子网→发给默认网关<br>2. A查ARP缓存获取网关MAC（没有则ARP请求）<br>3. A封装以太网帧（目的MAC=网关MAC）发送<br>4. 路由器R收到帧，解封装得到IP分组<br>5. R查路由表（最长前缀匹配）<br>6. R将TTL减1，重新计算首部校验和<br>7. R查ARP获取下一跳MAC（或目的主机MAC）<br>8. R重新封装帧（新源MAC=R的MAC，新目的MAC=下一跳）<br>9. 转发到对应接口<br>10. 目的主机B收到<br><br><strong>注意：</strong>IP地址不变，MAC地址每跳都变",
    "context": "大纲：IP转发全过程"
  },
  {
    "id": "ch4_042",
    "chapter": "ch4",
    "type": "calc",
    "question": "NAT转换表示例",
    "answer": "<strong>NAT转换示例：</strong><br>内网主机192.168.1.10:1234访问公网服务器8.8.8.8:80<br><br><strong>NAT转换表：</strong><br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>方向</th><th>源IP</th><th>源端口</th><th>目的IP</th><th>目的端口</th></tr>\n<tr><td>内→外(原始)</td><td>192.168.1.10</td><td>1234</td><td>8.8.8.8</td><td>80</td></tr>\n<tr><td>内→外(NAT后)</td><td>203.0.113.1</td><td>5678</td><td>8.8.8.8</td><td>80</td></tr>\n<tr><td>外→内(原始)</td><td>8.8.8.8</td><td>80</td><td>203.0.113.1</td><td>5678</td></tr>\n<tr><td>外→内(NAT后)</td><td>8.8.8.8</td><td>80</td><td>192.168.1.10</td><td>1234</td></tr></table><br>NAT路由器维护（192.168.1.10:1234 ↔ 203.0.113.1:5678）映射",
    "context": "大纲：NAT转换"
  },
  {
    "id": "ch4_043",
    "chapter": "ch4",
    "type": "process",
    "question": "ARP完整工作过程",
    "answer": "<strong>场景：</strong>主机A(192.168.1.10/24)发送给同子网的B(192.168.1.20/24)<br><br><strong>步骤：</strong><br>1. A检查ARP缓存是否有B的MAC<br>2. 没有→A广播ARP请求<br>&nbsp;&nbsp;目的MAC=FF-FF-FF-FF-FF-FF<br>&nbsp;&nbsp;\"谁的IP是192.168.1.20？请告诉192.168.1.10\"<br>3. 所有主机收到，只有B回复<br>4. B单播ARP响应<br>&nbsp;&nbsp;\"192.168.1.20的MAC是BB-BB-BB-BB-BB-BB\"<br>5. A收到后更新ARP缓存<br>6. A用B的MAC封装帧发送<br><br><strong>跨子网场景：</strong><br>A发给不同子网的C→ARP请求的是<strong>网关的MAC</strong><br>帧的目的MAC=网关MAC，目的IP=C的IP",
    "context": "大纲：ARP工作过程"
  },
  {
    "id": "ch4_044",
    "chapter": "ch4",
    "type": "calc",
    "question": "OSPF链路代价计算",
    "answer": "<strong>OSPF链路代价计算：</strong><br><br><strong>默认公式：</strong><br><code>代价 = 参考带宽 / 接口带宽</code><br>参考带宽默认10⁸(100Mbps)<br><br><strong>常见接口代价：</strong><br>• 10Mbps以太网：10⁸/10⁷ = 10<br>• 100Mbps快速以太网：10⁸/10⁸ = 1<br>• 1Gbps千兆以太网：10⁸/10⁹ = 0.1→1（最小为1）<br>• 串行线路(64kbps)：10⁸/64000 ≈ 1562<br><br><strong>路径选择：</strong><br>选择总代价最小的路径<br><br><strong>例题：</strong>A到B有两条路：<br>路径1：10Mbps+100Mbps，代价=10+1=11<br>路径2：100Mbps+100Mbps，代价=1+1=2<br>选择路径2",
    "context": "大纲：OSPF代价计算"
  },
  {
    "id": "ch4_045",
    "chapter": "ch4",
    "type": "calc",
    "question": "网络层综合计算题",
    "answer": "<strong>综合例题：</strong><br>主机A(192.168.1.10/24)向主机B(10.0.0.20/8)发送1500B数据<br><br><strong>(1) A如何找到网关？</strong><br>A的子网掩码/24，B的IP不在同一子网→通过ARP获取默认网关MAC<br><br><strong>(2) IP分组构造：</strong><br>源IP=192.168.1.10，目的IP=10.0.0.20<br>TTL=64，协议=6(TCP)<br><br><strong>(3) 是否需要分片？</strong><br>若MTU=1500B：IP分组总长=20+1500=1520B>1500→需要分片<br>分片1：20+1480B，偏移0，MF=1<br>分片2：20+20B，偏移185，MF=0<br><br><strong>(4) 路由器转发：</strong><br>查路由表→最长前缀匹配→TTL减1→重算校验和→查下一跳MAC→重新封装帧",
    "context": "大纲：网络层综合计算"
  },
  {
    "id": "ch5_001",
    "chapter": "ch5",
    "type": "concept",
    "question": "传输层的功能",
    "answer": "<strong>传输层</strong>提供进程到进程的逻辑通信<br><br><strong>主要功能：</strong><br>1. <strong>复用与分用：</strong><br>• 复用：多个进程的数据通过一个网络层协议发送<br>• 分用：接收方将数据分发给正确的进程<br>• 通过端口号实现<br><br>2. <strong>差错检测：</strong>校验和检测数据错误<br><br>3. <strong>可靠数据传输：</strong>TCP提供（UDP不提供）<br>• 序号、确认、重传<br>• 流量控制、拥塞控制<br><br>4. <strong>连接管理：</strong>TCP的三次握手和四次挥手<br><br><strong>传输层 vs 网络层：</strong><br>• 网络层：主机到主机（逻辑通信）<br>• 传输层：进程到进程（逻辑通信）",
    "context": "大纲：传输层功能"
  },
  {
    "id": "ch5_002",
    "chapter": "ch5",
    "type": "compare",
    "question": "传输层与网络层的关系",
    "answer": "<strong>传输层与网络层的区别：</strong><br><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>网络层</th><th>传输层</th></tr>\n<tr><td>通信对象</td><td>主机到主机</td><td>进程到进程</td></tr>\n<tr><td>协议</td><td>IP（不可靠）</td><td>TCP/UDP</td></tr>\n<tr><td>寻址</td><td>IP地址</td><td>端口号</td></tr>\n<tr><td>可靠传输</td><td>不保证</td><td>TCP保证</td></tr>\n<tr><td>连接</td><td>无连接(IP)</td><td>TCP面向连接</td></tr></table><br><strong>关系：</strong><br>• 传输层依赖网络层的服务<br>• 传输层可以提供网络层没有的保证<br>• TCP在不可靠的IP上提供可靠传输",
    "context": "大纲：传输层与网络层"
  },
  {
    "id": "ch5_003",
    "chapter": "ch5",
    "type": "concept",
    "question": "端口号分类",
    "answer": "<strong>端口号(16bit)：</strong>0~65535<br><br><strong>三类端口：</strong><br>• <strong>知名端口(0~1023)：</strong>分配给常用应用<br>&nbsp;&nbsp;- HTTP: 80, HTTPS: 443<br>&nbsp;&nbsp;- FTP: 20/21, SSH: 22, Telnet: 23<br>&nbsp;&nbsp;- SMTP: 25, POP3: 110, IMAP: 143<br>&nbsp;&nbsp;- DNS: 53, DHCP: 67/68<br><br>• <strong>注册端口(1024~49151)：</strong>用户注册使用<br>&nbsp;&nbsp;- MySQL: 3306, RDP: 3389<br>&nbsp;&nbsp;- PostgreSQL: 5432<br><br>• <strong>动态端口(49152~65535)：</strong>客户端临时使用<br><br><strong>套接字(Socket)：</strong><br>Socket = (IP地址, 端口号)<br>唯一标识一个网络通信的端点",
    "context": "大纲：端口号"
  },
  {
    "id": "ch5_004",
    "chapter": "ch5",
    "type": "concept",
    "question": "UDP用户数据报协议概述",
    "answer": "<strong>UDP(User Datagram Protocol)：</strong><br>无连接、不可靠的传输层协议<br><br><strong>特点：</strong><br>• <strong>无连接：</strong>发送前不需要建立连接<br>• <strong>不可靠：</strong>尽最大努力交付，不保证到达<br>• <strong>面向报文：</strong>保留报文边界（不拆分不合并）<br>• <strong>没有拥塞控制</strong><br>• <strong>首部开销小</strong>（8B vs TCP的20B）<br>• <strong>支持一对多、多对多</strong><br><br><strong>适用场景：</strong><br>• DNS查询（小数据、快速响应）<br>• 视频/音频流（容忍丢包、实时性要求高）<br>• DHCP、SNMP<br>• 游戏（实时交互）<br><br><strong>UDP上层可实现可靠传输：</strong>如QUIC协议",
    "context": "大纲：UDP协议"
  },
  {
    "id": "ch5_005",
    "chapter": "ch5",
    "type": "concept",
    "question": "UDP首部格式（含SVG图示）",
    "answer": "<strong>UDP首部(8B)：</strong><br><svg width=\"460\" height=\"55\" viewBox=\"0 0 460 55\"><rect x=\"10\" y=\"5\" width=\"100\" height=\"35\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"30\" y=\"27\" font-size=\"11\">源端口(16b)</text><text x=\"35\" y=\"48\" font-size=\"9\">2B</text><rect x=\"110\" y=\"5\" width=\"100\" height=\"35\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"120\" y=\"27\" font-size=\"11\">目的端口(16b)</text><text x=\"135\" y=\"48\" font-size=\"9\">2B</text><rect x=\"210\" y=\"5\" width=\"100\" height=\"35\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"235\" y=\"27\" font-size=\"11\">长度(16b)</text><text x=\"240\" y=\"48\" font-size=\"9\">2B</text><rect x=\"310\" y=\"5\" width=\"120\" height=\"35\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"330\" y=\"27\" font-size=\"11\">校验和(16b)</text><text x=\"350\" y=\"48\" font-size=\"9\">2B</text></svg><br>\n<strong>字段说明：</strong><br>• <strong>源端口(2B)：</strong>可选，不需要时填0<br>• <strong>目的端口(2B)：</strong>必须<br>• <strong>长度(2B)：</strong>首部+数据的总长度，最小8（只有首部）<br>• <strong>校验和(2B)：</strong>可选（IPv4），强制（IPv6）<br><br><strong>注意：</strong>校验和包括伪首部+UDP首部+数据",
    "context": "大纲：UDP首部"
  },
  {
    "id": "ch5_006",
    "chapter": "ch5",
    "type": "formula",
    "question": "UDP校验和与伪首部",
    "answer": "<strong>UDP校验和计算：</strong><br><br><strong>伪首部(Pseudo Header)：</strong><br>从IP首部提取的字段，不实际传输，仅用于校验和计算<br><br><strong>伪首部包含：</strong><br>• 源IP地址(4B)<br>• 目的IP地址(4B)<br>• 全零(1B) + 协议号17(1B) + UDP长度(2B)<br><br><strong>计算过程：</strong><br>1. 构造伪首部 + UDP首部 + 数据<br>2. 数据部分奇数长度则补0<br>3. 按16位分组，求反码和<br>4. 对和取反码→校验和<br><br><strong>为什么需要伪首部？</strong><br>确保分组到达了正确的目的主机和协议<br>（防止IP层将分组投递到错误的主机或协议）",
    "context": "大纲：UDP校验和"
  },
  {
    "id": "ch5_007",
    "chapter": "ch5",
    "type": "compare",
    "question": "UDP与TCP对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>TCP</th><th>UDP</th></tr>\n<tr><td>连接</td><td>面向连接</td><td>无连接</td></tr>\n<tr><td>可靠性</td><td>可靠传输</td><td>不可靠</td></tr>\n<tr><td>传输方式</td><td>字节流</td><td>报文</td></tr>\n<tr><td>首部大小</td><td>20~60B</td><td>8B</td></tr>\n<tr><td>流量控制</td><td>有(滑动窗口)</td><td>无</td></tr>\n<tr><td>拥塞控制</td><td>有</td><td>无</td></tr>\n<tr><td>通信方式</td><td>点对点</td><td>支持多播</td></tr>\n<tr><td>适用</td><td>文件传输、Web</td><td>DNS、视频流</td></tr></table>",
    "context": "大纲：TCP与UDP对比"
  },
  {
    "id": "ch5_008",
    "chapter": "ch5",
    "type": "concept",
    "question": "TCP传输控制协议概述",
    "answer": "<strong>TCP(Transmission Control Protocol)：</strong><br>面向连接、可靠的传输层协议<br><br><strong>核心特点：</strong><br>• <strong>面向连接：</strong>通信前需三次握手建立连接<br>• <strong>可靠传输：</strong>序号、确认、重传机制<br>• <strong>面向字节流：</strong>不保留报文边界<br>• <strong>点对点：</strong>一对一通信<br>• <strong>全双工：</strong>双方可同时收发<br>• <strong>流量控制：</strong>滑动窗口(rwnd)<br>• <strong>拥塞控制：</strong>慢开始、拥塞避免、快重传、快恢复<br><br><strong>TCP连接：</strong><br>• 每条TCP连接有两个端点，称为Socket<br>• Socket = (IP地址, 端口号)<br>• TCP连接 = {(IP1:port1), (IP2:port2)}",
    "context": "大纲：TCP协议"
  },
  {
    "id": "ch5_009",
    "chapter": "ch5",
    "type": "concept",
    "question": "TCP首部格式（含SVG图示）",
    "answer": "<strong>TCP首部(20B固定 + 可选)：</strong><br><svg width=\"480\" height=\"110\" viewBox=\"0 0 480 110\"><rect x=\"5\" y=\"5\" width=\"110\" height=\"25\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"25\" y=\"22\" font-size=\"9\">源端口(16b)</text><rect x=\"115\" y=\"5\" width=\"110\" height=\"25\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"130\" y=\"22\" font-size=\"9\">目的端口(16b)</text><rect x=\"225\" y=\"5\" width=\"130\" height=\"25\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"255\" y=\"22\" font-size=\"9\">序号Seq(32b)</text><rect x=\"5\" y=\"30\" width=\"130\" height=\"25\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"25\" y=\"47\" font-size=\"9\">确认号Ack(32b)</text><rect x=\"135\" y=\"30\" width=\"45\" height=\"25\" fill=\"#FFF9C4\" stroke=\"#333\"/><text x=\"140\" y=\"47\" font-size=\"9\">首部</text><rect x=\"180\" y=\"30\" width=\"30\" height=\"25\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"185\" y=\"47\" font-size=\"9\">保留</text><rect x=\"210\" y=\"30\" width=\"120\" height=\"25\" fill=\"#B3E5FC\" stroke=\"#333\"/><text x=\"220\" y=\"47\" font-size=\"9\">标志位(6b)</text><rect x=\"330\" y=\"30\" width=\"80\" height=\"25\" fill=\"#F8BBD0\" stroke=\"#333\"/><text x=\"335\" y=\"47\" font-size=\"9\">窗口(16b)</text><rect x=\"5\" y=\"55\" width=\"80\" height=\"25\" fill=\"#DCEDC8\" stroke=\"#333\"/><text x=\"10\" y=\"72\" font-size=\"9\">校验和(16b)</text><rect x=\"85\" y=\"55\" width=\"80\" height=\"25\" fill=\"#D1C4E9\" stroke=\"#333\"/><text x=\"90\" y=\"72\" font-size=\"9\">紧急指针</text></svg><br>\n<strong>关键字段：</strong><br>• <strong>序号(Seq)：</strong>本报文段数据第一个字节的编号<br>• <strong>确认号(Ack)：</strong>期望收到下一个字节的编号<br>• <strong>标志位：</strong>SYN/ACK/FIN/RST/PSH/URG<br>• <strong>窗口：</strong>接收窗口大小(rwnd)",
    "context": "大纲：TCP首部"
  },
  {
    "id": "ch5_010",
    "chapter": "ch5",
    "type": "concept",
    "question": "TCP六大标志位",
    "answer": "<strong>TCP标志位(FLAGS)：</strong><br><br><strong>SYN(Synchronize)：</strong><br>• 同步位，用于建立连接<br>• SYN=1表示请求建立连接<br><br><strong>ACK(Acknowledgment)：</strong><br>• 确认位，ACK=1时确认号字段有效<br>• 连接建立后所有报文段ACK=1<br><br><strong>FIN(Finish)：</strong><br>• 终止位，用于释放连接<br>• FIN=1表示发送方数据发送完毕<br><br><strong>RST(Reset)：</strong><br>• 复位位，强制关闭连接<br>• 连接异常时使用<br><br><strong>PSH(Push)：</strong><br>• 推送位，要求接收方尽快将数据交付应用层<br><br><strong>URG(Urgent)：</strong><br>• 紧急位，URG=1时紧急指针有效",
    "context": "大纲：TCP标志位"
  },
  {
    "id": "ch5_011",
    "chapter": "ch5",
    "type": "process",
    "question": "TCP三次握手详解（含状态变化）",
    "answer": "<strong>三次握手(Three-Way Handshake)：</strong><br><br><svg width=\"400\" height=\"170\" viewBox=\"0 0 400 170\"><text x=\"20\" y=\"15\" font-size=\"11\" font-weight=\"bold\">客户端</text><text x=\"320\" y=\"15\" font-size=\"11\" font-weight=\"bold\">服务器</text><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"165\" stroke=\"#2196F3\" stroke-width=\"2\"/><line x1=\"350\" y1=\"25\" x2=\"350\" y2=\"165\" stroke=\"#4CAF50\" stroke-width=\"2\"/><text x=\"10\" y=\"45\" font-size=\"9\" fill=\"#666\">CLOSED</text><text x=\"140\" y=\"50\" font-size=\"10\">①SYN=1,seq=x</text><polygon points=\"50,45 55,40 55,50\" fill=\"#333\"/><line x1=\"55\" y1=\"45\" x2=\"345\" y2=\"75\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"345,75 340,70 340,80\" fill=\"#333\"/><text x=\"10\" y=\"70\" font-size=\"9\" fill=\"#666\">SYN_SENT</text><text x=\"355\" y=\"70\" font-size=\"9\" fill=\"#666\">LISTEN</text><text x=\"140\" y=\"85\" font-size=\"10\">②SYN=1,ACK=1,seq=y,ack=x+1</text><line x1=\"345\" y1=\"80\" x2=\"55\" y2=\"105\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"55,105 60,100 60,110\" fill=\"#333\"/><text x=\"10\" y=\"100\" font-size=\"9\" fill=\"#666\">ESTABLISHED</text><text x=\"355\" y=\"100\" font-size=\"9\" fill=\"#666\">SYN_RCVD</text><text x=\"140\" y=\"120\" font-size=\"10\">③ACK=1,ack=y+1</text><polygon points=\"50,115 55,110 55,120\" fill=\"#333\"/><line x1=\"55\" y1=\"115\" x2=\"345\" y2=\"140\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"345,140 340,135 340,145\" fill=\"#333\"/><text x=\"10\" y=\"145\" font-size=\"9\" fill=\"#666\">ESTABLISHED</text><text x=\"355\" y=\"145\" font-size=\"9\" fill=\"#666\">ESTABLISHED</text></svg><br><strong>为什么是三次？</strong><br>防止失效的连接请求到达服务器，造成资源浪费",
    "context": "大纲：TCP三次握手"
  },
  {
    "id": "ch5_012",
    "chapter": "ch5",
    "type": "process",
    "question": "TCP四次挥手详解（含TIME_WAIT）",
    "answer": "<strong>四次挥手(Four-Way Handshake)：</strong><br><br><svg width=\"400\" height=\"180\" viewBox=\"0 0 400 180\"><text x=\"20\" y=\"15\" font-size=\"11\" font-weight=\"bold\">客户端</text><text x=\"320\" y=\"15\" font-size=\"11\" font-weight=\"bold\">服务器</text><line x1=\"50\" y1=\"25\" x2=\"50\" y2=\"175\" stroke=\"#2196F3\" stroke-width=\"2\"/><line x1=\"350\" y1=\"25\" x2=\"350\" y2=\"175\" stroke=\"#4CAF50\" stroke-width=\"2\"/><text x=\"140\" y=\"40\" font-size=\"10\">①FIN=1,seq=u</text><line x1=\"55\" y1=\"35\" x2=\"345\" y2=\"60\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"345,60 340,55 340,65\" fill=\"#333\"/><text x=\"140\" y=\"75\" font-size=\"10\">②ACK=1,ack=u+1</text><line x1=\"345\" y1=\"70\" x2=\"55\" y2=\"95\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"55,95 60,90 60,100\" fill=\"#333\"/><text x=\"10\" y=\"100\" font-size=\"9\" fill=\"#666\">FIN_WAIT_1→FIN_WAIT_2</text><text x=\"140\" y=\"110\" font-size=\"10\">③FIN=1,seq=w</text><line x1=\"345\" y1=\"105\" x2=\"55\" y2=\"130\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"55,130 60,125 60,135\" fill=\"#333\"/><text x=\"140\" y=\"145\" font-size=\"10\">④ACK=1,ack=w+1</text><line x1=\"55\" y1=\"140\" x2=\"345\" y2=\"160\" stroke=\"#333\" stroke-width=\"1.5\"/><polygon points=\"345,160 340,155 340,165\" fill=\"#333\"/><text x=\"10\" y=\"155\" font-size=\"9\" fill=\"#666\">TIME_WAIT(2MSL)</text></svg><br><strong>TIME_WAIT = 2MSL(最大报文段生存时间)</strong><br>原因：①确保最后的ACK到达 ②让旧连接的报文消亡",
    "context": "大纲：TCP四次挥手"
  },
  {
    "id": "ch5_013",
    "chapter": "ch5",
    "type": "concept",
    "question": "SYN洪泛攻击",
    "answer": "<strong>SYN Flood攻击：</strong><br>利用TCP三次握手的缺陷进行的DoS攻击<br><br><strong>攻击原理：</strong><br>1. 攻击者发送大量SYN请求<br>2. 服务器为每个SYN分配资源，回复SYN+ACK<br>3. 攻击者不回复第三次ACK<br>4. 服务器半开连接耗尽资源<br><br><strong>危害：</strong><br>• 服务器资源耗尽<br>• 无法接受新的合法连接<br><br><strong>防御方法：</strong><br>• <strong>SYN Cookie：</strong>不分配资源，将状态编码在序列号中<br>• <strong>SYN Cache：</strong>限制半开连接数<br>• <strong>防火墙过滤：</strong>检测异常SYN流量<br>• <strong>增大半连接队列</strong>",
    "context": "大纲：SYN洪泛攻击"
  },
  {
    "id": "ch5_014",
    "chapter": "ch5",
    "type": "concept",
    "question": "TCP可靠传输机制",
    "answer": "<strong>TCP可靠传输机制：</strong><br><br><strong>1. 序号机制：</strong><br>• 每个字节都有序号<br>• 报文段序号=数据第一个字节的编号<br><br><strong>2. 确认机制：</strong><br>• 累积确认：ACK=n表示n之前所有字节都已正确接收<br>• 延迟确认：收到数据后延迟发送ACK（最多等500ms）<br><br><strong>3. 重传机制：</strong><br>• <strong>超时重传(RTO)：</strong>超过重传时间未收到ACK则重传<br>• <strong>快速重传：</strong>收到3个重复ACK立即重传（不等超时）<br><br><strong>4. 校验和：</strong><br>检测数据在传输中是否出错<br><br><strong>5. 序号去重：</strong><br>接收方根据序号去除重复报文段",
    "context": "大纲：TCP可靠传输"
  },
  {
    "id": "ch5_015",
    "chapter": "ch5",
    "type": "formula",
    "question": "TCP RTT估算与超时计算",
    "answer": "<strong>RTT估算(Karn算法)：</strong><br><br><strong>指数加权移动平均(EWMA)：</strong><br><code>EstimatedRTT = (1-α)×EstimatedRTT + α×SampleRTT</code><br>α通常取0.125<br><br><strong>偏差计算：</strong><br><code>DevRTT = (1-β)×DevRTT + β×|SampleRTT-EstimatedRTT|</code><br>β通常取0.25<br><br><strong>超时时间：</strong><br><code>RTO = EstimatedRTT + 4×DevRTT</code><br><br><strong>Karn算法：</strong><br>重传的报文段不用于RTT估算（避免歧义）<br><br><strong>例题：</strong><br>SampleRTT=100ms, EstimatedRTT=120ms, DevRTT=10ms<br>新EstimatedRTT = 0.875×120 + 0.125×100 = 117.5ms<br>新DevRTT = 0.75×10 + 0.25×|100-117.5| = 11.875ms<br>RTO = 117.5 + 4×11.875 = 165ms",
    "context": "大纲：RTT估算"
  },
  {
    "id": "ch5_016",
    "chapter": "ch5",
    "type": "process",
    "question": "TCP流量控制（滑动窗口rwnd）",
    "answer": "<strong>流量控制(Flow Control)：</strong><br>防止发送方发送过快，导致接收方缓冲区溢出<br><br><strong>机制：</strong><br>• 接收方在ACK中通告接收窗口大小(rwnd)<br>• 发送方的发送窗口 ≤ rwnd<br>• rwnd=0时，发送方停止发送<br><br><strong>rwnd=0的处理：</strong><br>发送方收到rwnd=0后停止发送<br>但仍定期发送<strong>零窗口探测报文</strong><br>防止死锁（接收方发的窗口更新可能丢失）<br><br><strong>发送窗口：</strong><br>• 发送窗口 = min(rwnd, cwnd)<br>• rwnd：接收方通告的窗口（流量控制）<br>• cwnd：拥塞窗口（拥塞控制）<br><br><strong>与拥塞控制的区别：</strong><br>流量控制是端到端的，拥塞控制是全局的",
    "context": "大纲：TCP流量控制"
  },
  {
    "id": "ch5_017",
    "chapter": "ch5",
    "type": "process",
    "question": "慢开始算法",
    "answer": "<strong>慢开始(Slow Start)：</strong><br><br><strong>目的：</strong>探测网络容量，逐步增大发送速率<br><br><strong>过程：</strong><br>1. 初始cwnd=1 MSS（或更大，现代实现通常更大）<br>2. 每收到一个ACK，cwnd += 1 MSS<br>3. 即每经过一个RTT，cwnd翻倍（指数增长）<br>4. 当cwnd达到ssthresh时，进入拥塞避免<br><br><strong>ssthresh(慢开始门限)：</strong><br>• 初始值通常为65535B或更大<br>• 发生超时：ssthresh = cwnd/2, cwnd = 1, 重新慢开始<br><br><strong>增长过程：</strong><br>RTT1: cwnd=1<br>RTT2: cwnd=2<br>RTT3: cwnd=4<br>RTT4: cwnd=8<br>...直到cwnd ≥ ssthresh",
    "context": "大纲：慢开始"
  },
  {
    "id": "ch5_018",
    "chapter": "ch5",
    "type": "process",
    "question": "拥塞避免算法",
    "answer": "<strong>拥塞避免(Congestion Avoidance)：</strong><br><br><strong>目的：</strong>当cwnd较大时，减缓增长速度<br><br><strong>触发条件：</strong>cwnd ≥ ssthresh时，从慢开始切换到拥塞避免<br><br><strong>过程：</strong><br>• 每经过一个RTT，cwnd += 1 MSS（线性增长）<br>• 即每收到一个ACK，cwnd += MSS×(MSS/cwnd)<br><br><strong>发生超时的处理：</strong><br>1. ssthresh = cwnd / 2<br>2. cwnd = 1 MSS<br>3. 重新进入慢开始<br><br><strong>完整流程：</strong><br>慢开始(指数增长) → 达到ssthresh → 拥塞避免(线性增长) → 超时 → ssthresh减半，cwnd=1 → 重新慢开始",
    "context": "大纲：拥塞避免"
  },
  {
    "id": "ch5_019",
    "chapter": "ch5",
    "type": "process",
    "question": "快重传算法",
    "answer": "<strong>快重传(Fast Retransmit)：</strong><br><br><strong>目的：</strong>不等超时就重传丢失的报文段<br><br><strong>触发条件：</strong>收到<strong>3个重复ACK</strong><br><br><strong>原理：</strong><br>• 发送方发送M1~M5<br>• 若M2丢失，M3/M4/M5到达<br>• 接收方收到M3/M4/M5时，每次重发ACK=2（期望M2）<br>• 发送方收到3个ACK=2→知道M2丢失→立即重传M2<br><br><strong>为什么是3个？</strong><br>1个重复ACK可能是乱序到达<br>2个可能是巧合<br>3个大概率是丢失<br><br><strong>效果：</strong><br>减少了等待超时的时间<br>网络还未严重拥塞，只需重传丢失的报文段",
    "context": "大纲：快重传"
  },
  {
    "id": "ch5_020",
    "chapter": "ch5",
    "type": "process",
    "question": "快恢复算法",
    "answer": "<strong>快恢复(Fast Recovery)：</strong><br><br><strong>触发条件：</strong>收到3个重复ACK（与快重传配合）<br><br><strong>过程：</strong><br>1. ssthresh = cwnd / 2<br>2. cwnd = ssthresh + 3 MSS（不是从1开始！）<br>3. 进入拥塞避免阶段（线性增长）<br><br><strong>与超时的区别：</strong><br>• 超时：cwnd=1，从慢开始（网络可能严重拥塞）<br>• 3个重复ACK：cwnd=ssthresh+3，从拥塞避免（网络可能轻微拥塞）<br><br><strong>Tahoe vs Reno：</strong><br>• TCP Tahoe：无论超时还是3重复ACK，都cwnd=1<br>• TCP Reno：超时→cwnd=1，3重复ACK→快恢复<br>• 现代实现通常使用Reno或更先进的变种",
    "context": "大纲：快恢复"
  },
  {
    "id": "ch5_021",
    "chapter": "ch5",
    "type": "compare",
    "question": "拥塞控制综合：超时 vs 3个重复ACK",
    "answer": "<strong>两种情况的处理对比：</strong><br><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>情况</th><th>超时</th><th>3个重复ACK</th></tr>\n<tr><td>严重程度</td><td>严重拥塞</td><td>轻微拥塞</td></tr>\n<tr><td>ssthresh</td><td>cwnd/2</td><td>cwnd/2</td></tr>\n<tr><td>cwnd变化</td><td>cwnd=1</td><td>cwnd=ssthresh+3</td></tr>\n<tr><td>阶段</td><td>慢开始</td><td>拥塞避免</td></tr>\n<tr><td>恢复速度</td><td>慢</td><td>快</td></tr>\n<tr><td>算法名</td><td>慢开始</td><td>快重传+快恢复</td></tr></table><br><strong>记忆：</strong>超时=大问题（从头来），3重复ACK=小问题（快恢复）",
    "context": "大纲：拥塞控制对比"
  },
  {
    "id": "ch5_022",
    "chapter": "ch5",
    "type": "calc",
    "question": "拥塞窗口变化计算",
    "answer": "<strong>例题：</strong>初始ssthresh=16 MSS，发生以下事件：<br>①超时 ②3个重复ACK ③超时<br><br><strong>事件①：超时</strong><br>ssthresh = 16/2 = 8, cwnd = 1<br>慢开始：1→2→4→8（达到ssthresh）<br>拥塞避免：8→9→10→11→12→13→14→15→16→17→18...<br><br><strong>事件②：3个重复ACK（假设cwnd=18时）</strong><br>ssthresh = 18/2 = 9, cwnd = 9+3 = 12<br>拥塞避免：12→13→14→15→16→17→18→19→20...<br><br><strong>事件③：超时（假设cwnd=20时）</strong><br>ssthresh = 20/2 = 10, cwnd = 1<br>慢开始：1→2→4→8→10（达到ssthresh）<br>拥塞避免：10→11→12→13...",
    "context": "大纲：拥塞窗口计算"
  },
  {
    "id": "ch5_023",
    "chapter": "ch5",
    "type": "concept",
    "question": "糊涂窗口综合征",
    "answer": "<strong>Silly Window Syndrome(糊涂窗口综合征)：</strong><br>接收方每次只通告很小的窗口，导致发送方发送大量小报文段<br><br><strong>产生原因：</strong><br>接收方应用层每次只读取少量数据→缓冲区几乎满→通告小窗口→发送方发送小报文段<br><br><strong>后果：</strong><br>• 效率极低（首部20B + 数据1B = 21B）<br>• 网络中充斥大量小报文段<br><br><strong>解决方案（Clark方法）：</strong><br>接收方只要有少量空间就不通告<br>直到缓冲区有足够空间（至少一个MSS或缓冲区的一半）才通告<br><br><strong>与Nagle算法配合：</strong><br>Nagle解决发送方，Clark解决接收方",
    "context": "大纲：糊涂窗口综合征"
  },
  {
    "id": "ch5_024",
    "chapter": "ch5",
    "type": "concept",
    "question": "Nagle算法",
    "answer": "<strong>Nagle算法：</strong>解决发送方发送大量小报文段的问题<br><br><strong>规则：</strong><br>1. 第一个数据段可以立即发送（即使只有1B）<br>2. 在收到所有已发数据的ACK之前，将后续数据缓存<br>3. 缓存到一个MSS大小或收到ACK后发送<br><br><strong>效果：</strong><br>• 低速应用：多个小数据合并成一个大报文段<br>• 高速应用：几乎每个RTT发送一个MSS<br><br><strong>禁用场景：</strong><br>鼠标移动等需要实时传输的交互式应用<br>设置TCP_NODELAY选项禁用Nagle<br><br><strong>与Clark配合：</strong><br>Nagle限制发送方小段，Clark限制接收方小窗口<br>两者配合解决糊涂窗口综合征",
    "context": "大纲：Nagle算法"
  },
  {
    "id": "ch5_025",
    "chapter": "ch5",
    "type": "concept",
    "question": "MSS最大报文段长度",
    "answer": "<strong>MSS(Maximum Segment Size)：</strong><br>TCP数据部分的最大长度（不含首部）<br><br><strong>默认值：</strong><br>• 以太网MTU=1500B<br>• IP首部20B + TCP首部20B = 40B<br>• MSS = 1500 - 40 = <strong>1460B</strong><br><br><strong>协商过程：</strong><br>• 在SYN报文段中携带MSS选项<br>• 双方取较小的MSS值<br><br><strong>MSS vs MTU vs 窗口：</strong><br>• MSS：单个TCP段数据最大长度<br>• MTU：单个IP分组最大长度<br>• 窗口：一次可以发送的最大数据量<br><br><strong>注意：</strong>MSS只控制TCP段大小，不控制发送窗口",
    "context": "大纲：MSS"
  },
  {
    "id": "ch5_026",
    "chapter": "ch5",
    "type": "compare",
    "question": "TCP字节流与UDP报文",
    "answer": "<strong>TCP面向字节流：</strong><br>• 应用层数据被TCP看作无结构的字节流<br>• TCP根据MSS将字节流分成段发送<br>• <strong>不保留</strong>应用层消息的边界<br>• 发送方write(\"AB\")、write(\"CD\")→接收方可能read到\"ABCD\"或\"A\",\"BCD\"等<br><br><strong>UDP面向报文：</strong><br>• 应用层交给UDP多少数据，UDP就发多少<br>• UDP添加首部后直接交给IP层<br>• <strong>保留</strong>应用层消息的边界<br>• 发送方send(\"AB\")、send(\"CD\")→接收方一定是recv到\"AB\"和\"CD\"<br><br><strong>影响：</strong><br>• TCP需要应用层自行界定消息边界<br>• UDP天然保留边界，适合定长消息",
    "context": "大纲：字节流与报文"
  },
  {
    "id": "ch5_027",
    "chapter": "ch5",
    "type": "compare",
    "question": "TCP与UDP的典型应用对应",
    "answer": "<strong>使用TCP的应用：</strong><br>• HTTP/HTTPS (Web浏览)<br>• FTP (文件传输)<br>• SMTP/POP3/IMAP (电子邮件)<br>• SSH/Telnet (远程登录)<br><br><strong>使用UDP的应用：</strong><br>• DNS (域名解析)<br>• DHCP (地址分配)<br>• SNMP (网络管理)<br>• TFTP (简单文件传输)<br>• RTP (实时音视频)<br>• 游戏<br><br><strong>两者都用：</strong><br>• DNS（通常UDP，大响应用TCP）<br>• QUIC（UDP上实现可靠传输）<br><br><strong>选择原则：</strong><br>需要可靠→TCP，需要实时/小数据→UDP",
    "context": "大纲：TCP与UDP应用"
  },
  {
    "id": "ch5_028",
    "chapter": "ch5",
    "type": "formula",
    "question": "TCP窗口与带宽利用率",
    "answer": "<strong>TCP吞吐量估算：</strong><br><br><code>吞吐量 ≈ 窗口大小 / RTT</code><br><br><strong>带宽时延积(BDP)：</strong><br><code>BDP = 带宽 × RTT</code><br>= 一条链路中正在传输的最大数据量<br><br><strong>最优窗口大小：</strong><br>窗口 ≥ BDP时可充分利用带宽<br><br><strong>例题：</strong>链路1Gbps，RTT=100ms<br>• BDP = 10⁹ × 0.1 = 10⁸bit = 12.5MB<br>• 需要窗口≥12.5MB才能充分利用带宽<br>• 默认窗口64KB远远不够<br>• 需要窗口缩放选项(Window Scale)<br><br><strong>带宽利用率：</strong><br><code>U = 窗口 / (带宽 × RTT) = 窗口 / BDP</code>",
    "context": "大纲：TCP带宽利用"
  },
  {
    "id": "ch5_029",
    "chapter": "ch5",
    "type": "concept",
    "question": "TCP公平性",
    "answer": "<strong>TCP公平性(Fairness)：</strong><br><br><strong>目标：</strong>多条TCP连接共享同一瓶颈链路时，应公平分配带宽<br><br><strong>理想情况：</strong><br>K条连接共享带宽B的链路→每条连接分配B/K<br><br><strong>TCP的公平性：</strong><br>• 拥塞避免阶段，cwnd线性增长<br>• 两条连接的cwnd增长线会收敛到公平分配点<br>• 原因：AIMD(加性增乘性减)策略<br><br><strong>AIMD(Additive Increase Multiplicative Decrease)：</strong><br>• 加性增：拥塞避免时每个RTT+1 MSS<br>• 乘性减：超时时cwnd减半<br>• AIMD保证了公平性<br><br><strong>不公平因素：</strong><br>• RTT小的连接增长更快<br>• UDP不参与公平竞争",
    "context": "大纲：TCP公平性"
  },
  {
    "id": "ch5_030",
    "chapter": "ch5",
    "type": "calc",
    "question": "408真题：三次握手序号计算",
    "answer": "<strong>408真题：</strong>主机甲和乙建立TCP连接，甲的初始序号为1000，乙的初始序号为2000。<br><br><strong>三次握手过程：</strong><br>① 甲→乙：SYN=1, seq=1000<br>② 乙→甲：SYN=1, ACK=1, seq=2000, ack=1001<br>③ 甲→乙：ACK=1, seq=1001, ack=2001<br><br><strong>数据传输：</strong><br>甲发送100B数据：seq=1001, 数据100B<br>乙确认：ack=1201（期望下一个字节编号）<br><br><strong>注意：</strong><br>• SYN和FIN各消耗一个序号<br>• ack = 收到的seq + 数据长度<br>• SYN报文：ack = seq + 1（SYN消耗1个序号）",
    "context": "408真题：三次握手计算"
  },
  {
    "id": "ch5_031",
    "chapter": "ch5",
    "type": "calc",
    "question": "408真题：四次挥手状态变化",
    "answer": "<strong>408真题：</strong>甲主动关闭连接<br><br><strong>状态变化：</strong><br>甲：ESTABLISHED → FIN_WAIT_1 → FIN_WAIT_2 → TIME_WAIT → CLOSED<br>乙：ESTABLISHED → CLOSE_WAIT → LAST_ACK → CLOSED<br><br><strong>① 甲→乙：</strong>FIN=1, seq=u<br>甲：FIN_WAIT_1<br>乙收到后：CLOSE_WAIT<br><br><strong>② 乙→甲：</strong>ACK=1, ack=u+1<br>甲收到后：FIN_WAIT_2<br><br><strong>③ 乙→甲：</strong>FIN=1, seq=w<br>（乙可能还有数据要发，所以②③之间可能有时间间隔）<br><br><strong>④ 甲→乙：</strong>ACK=1, ack=w+1<br>甲：TIME_WAIT<br>等待2MSL后：CLOSED",
    "context": "408真题：四次挥手"
  },
  {
    "id": "ch5_032",
    "chapter": "ch5",
    "type": "calc",
    "question": "408真题：拥塞控制窗口变化",
    "answer": "<strong>408真题：</strong>TCP连接，ssthresh=12 MSS，发生超时后又收到3个重复ACK<br><br><strong>阶段1：超时后慢开始</strong><br>cwnd=1, ssthresh=12（假设超时时cwnd=24，则ssthresh=24/2=12）<br>RTT1: cwnd=1→2<br>RTT2: cwnd=2→4<br>RTT3: cwnd=4→8<br>RTT4: cwnd=8→12(达到ssthresh)<br><br><strong>阶段2：拥塞避免（线性增长）</strong><br>RTT5: cwnd=12→13<br>RTT6: cwnd=13→14<br>...<br><br><strong>假设cwnd=16时收到3个重复ACK：</strong><br>ssthresh = 16/2 = 8<br>cwnd = 8+3 = 11（快恢复）<br>进入拥塞避免：11→12→13→14...",
    "context": "408真题：拥塞控制"
  },
  {
    "id": "ch5_033",
    "chapter": "ch5",
    "type": "calc",
    "question": "TCP序号与确认号计算",
    "answer": "<strong>例题：</strong>TCP连接，甲发送窗口10000B，已发送未确认：seq=5000~6999(2000B)<br><br><strong>(1) 甲还能发多少数据？</strong><br>窗口10000B - 已发未确认2000B = 还能发8000B<br><br><strong>(2) 乙收到seq=5000~5999的数据，返回：</strong><br>ack=6000（累积确认，期望下一个字节）<br><br><strong>(3) 甲收到ack=6000后：</strong><br>已发未确认：seq=6000~6999(1000B)<br>还能发：10000-1000=9000B<br><br><strong>(4) 若乙收到6000~6999，但5000~5999丢失：</strong><br>乙返回ack=5000（仍然期望5000）<br>甲收到3个ack=5000→快重传5000~5999",
    "context": "大纲：TCP序号计算"
  },
  {
    "id": "ch5_034",
    "chapter": "ch5",
    "type": "calc",
    "question": "传输层综合计算",
    "answer": "<strong>综合例题：</strong><br>TCP连接，带宽100Mbps，RTT=20ms，MSS=1460B<br><br><strong>(1) 带宽时延积：</strong><br>BDP = 100Mbps × 20ms = 2Mbit = 250KB<br><br><strong>(2) 窗口需要多大？</strong><br>窗口 ≥ 250KB才能充分利用带宽<br><br><strong>(3) 从慢开始到充分利用需要几个RTT？</strong><br>cwnd: 1→2→4→8→16→32→64→128→256(KB)<br>需要约8个RTT<br><br><strong>(4) 最大吞吐量：</strong><br>若窗口=64KB(默认最大)<br>吞吐量 = 64KB/20ms = 3.2MB/s = 25.6Mbps<br>仅为带宽的25.6%（远未充分利用）",
    "context": "大纲：传输层综合计算"
  },
  {
    "id": "ch5_035",
    "chapter": "ch5",
    "type": "calc",
    "question": "传输层综合真题",
    "answer": "<strong>综合真题：</strong><br>甲乙建立TCP连接，MSS=1000B，甲的窗口为20000B<br><br><strong>(1) 甲最多能发多少个报文段？</strong><br>20000/1000 = 20个<br><br><strong>(2) 若RTT=10ms，带宽=1Gbps</strong><br>BDP = 1Gbps×10ms = 10Mbit = 1.25MB<br>窗口20000B远小于BDP，无法充分利用<br><br><strong>(3) 甲连续发送20个MSS，乙每收到5个确认一次</strong><br>甲发完20个后等待ACK<br>乙：收到5个→ACK5005，收到10个→ACK10005<br>收到15个→ACK15005，收到20个→ACK20005<br>（累积确认）",
    "context": "大纲：传输层综合计算"
  },
  {
    "id": "ch6_001",
    "chapter": "ch6",
    "type": "compare",
    "question": "C/S模型与P2P模型",
    "answer": "<strong>C/S(客户端/服务器)模型：</strong><br>• 服务器：始终运行，等待客户端请求<br>• 客户端：主动发起请求，间歇性连接<br>• 服务器是通信的中心<br>• 如：Web、FTP、Email<br><br><strong>P2P(对等)模型：</strong><br>• 没有固定的服务器<br>• 每个节点既是客户端又是服务器<br>• 可扩展性好（节点越多，资源越多）<br>• 如：BitTorrent、区块链<br><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>C/S</th><th>P2P</th></tr>\n<tr><td>服务器</td><td>专用服务器</td><td>无专用服务器</td></tr>\n<tr><td>可扩展性</td><td>服务器瓶颈</td><td>好</td></tr>\n<tr><td>管理</td><td>集中管理</td><td>分散管理</td></tr>\n<tr><td>典型应用</td><td>Web、FTP</td><td>BitTorrent</td></tr></table>",
    "context": "大纲：C/S与P2P"
  },
  {
    "id": "ch6_002",
    "chapter": "ch6",
    "type": "concept",
    "question": "DNS域名系统概述",
    "answer": "<strong>DNS(Domain Name System)：</strong><br>将域名解析为IP地址的分布式数据库系统<br><br><strong>功能：</strong><br>• 域名→IP地址（正向解析）<br>• IP地址→域名（反向解析）<br>• 邮件服务器查询（MX记录）<br><br><strong>特点：</strong><br>• 分布式数据库（不是集中式的）<br>• 客户端/服务器模式<br>• 使用UDP（端口53），大响应用TCP<br>• 应用层协议<br><br><strong>为什么需要DNS？</strong><br>• IP地址难记，域名有意义<br>• 域名长度可变，IP地址固定32/128位<br>• 一个域名可以对应多个IP（负载均衡）",
    "context": "大纲：DNS概述"
  },
  {
    "id": "ch6_003",
    "chapter": "ch6",
    "type": "concept",
    "question": "DNS协议模型与端口",
    "answer": "<strong>DNS协议：</strong><br><br><strong>传输层：</strong><br>• 通常使用<strong>UDP端口53</strong>（查询/响应小）<br>• 大于512B的响应使用<strong>TCP端口53</strong><br>• 区域传送(Zone Transfer)使用TCP<br><br><strong>报文格式：</strong><br>• 请求和响应格式相同<br>• 首部(12B)：标识、标志、问题数、回答数等<br>• 问题部分：查询的域名、类型、类<br>• 回答部分：资源记录(RR)<br><br><strong>记录类型：</strong><br>• A：域名→IPv4地址<br>• AAAA：域名→IPv6地址<br>• CNAME：域名别名<br>• MX：邮件交换记录<br>• NS：域名服务器记录<br>• PTR：IP→域名（反向解析）",
    "context": "大纲：DNS协议"
  },
  {
    "id": "ch6_004",
    "chapter": "ch6",
    "type": "concept",
    "question": "DNS域名结构（含域名树SVG）",
    "answer": "<strong>域名结构：</strong>层次化的命名空间<br><br><svg width=\"400\" height=\"130\" viewBox=\"0 0 400 130\"><circle cx=\"200\" cy=\"15\" r=\"12\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"185\" y=\"19\" font-size=\"10\">.</text><line x1=\"200\" y1=\"27\" x2=\"120\" y2=\"50\" stroke=\"#333\"/><line x1=\"200\" y1=\"27\" x2=\"200\" y2=\"50\" stroke=\"#333\"/><line x1=\"200\" y1=\"27\" x2=\"280\" y2=\"50\" stroke=\"#333\"/><circle cx=\"120\" cy=\"60\" r=\"12\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"105\" y=\"64\" font-size=\"9\">com</text><circle cx=\"200\" cy=\"60\" r=\"12\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"190\" y=\"64\" font-size=\"9\">cn</text><circle cx=\"280\" cy=\"60\" r=\"12\" fill=\"#E1BEE7\" stroke=\"#333\"/><text x=\"270\" y=\"64\" font-size=\"9\">org</text><line x1=\"120\" y1=\"72\" x2=\"80\" y2=\"95\" stroke=\"#333\"/><line x1=\"120\" y1=\"72\" x2=\"160\" y2=\"95\" stroke=\"#333\"/><line x1=\"200\" y1=\"72\" x2=\"200\" y2=\"95\" stroke=\"#333\"/><circle cx=\"80\" cy=\"105\" r=\"12\" fill=\"#FFF9C4\" stroke=\"#333\"/><text x=\"65\" y=\"109\" font-size=\"9\">google</text><circle cx=\"160\" cy=\"105\" r=\"12\" fill=\"#FFE0B2\" stroke=\"#333\"/><text x=\"145\" y=\"109\" font-size=\"9\">microsoft</text><circle cx=\"200\" cy=\"105\" r=\"12\" fill=\"#B3E5FC\" stroke=\"#333\"/><text x=\"190\" y=\"109\" font-size=\"9\">edu</text><line x1=\"80\" y1=\"117\" x2=\"60\" y2=\"130\" stroke=\"#333\"/><line x1=\"80\" y1=\"117\" x2=\"100\" y2=\"130\" stroke=\"#333\"/><text x=\"30\" y=\"135\" font-size=\"8\">www</text><text x=\"85\" y=\"135\" font-size=\"8\">mail</text></svg><br>\n域名从右到左：根域(.) → 顶级域(com/cn/org) → 二级域(google/edu) → 三级域(www)",
    "context": "大纲：DNS域名结构"
  },
  {
    "id": "ch6_005",
    "chapter": "ch6",
    "type": "concept",
    "question": "DNS域名服务器层级",
    "answer": "<strong>DNS服务器层级：</strong><br><br><strong>1. 根域名服务器：</strong><br>• 全球13个根服务器集群(A~M)<br>• 知道所有顶级域名服务器的地址<br>• 最重要的DNS服务器<br><br><strong>2. 顶级域名服务器：</strong><br>• 管理顶级域（如.com、.cn、.org）<br>• 知道该顶级域下所有权威服务器<br><br><strong>3. 权威域名服务器：</strong><br>• 管理特定域名的DNS记录<br>• 如：google.com的权威服务器<br><br><strong>4. 本地域名服务器：</strong><br>• 不严格属于DNS层级<br>• 每个ISP或机构都有<br>• 代理查询，缓存结果<br>• 主机的DNS请求首先发给本地服务器",
    "context": "大纲：DNS服务器"
  },
  {
    "id": "ch6_006",
    "chapter": "ch6",
    "type": "process",
    "question": "DNS递归查询",
    "answer": "<strong>递归查询(Recursive Query)：</strong><br><br><strong>过程：</strong><br>1. 主机向本地DNS服务器发起递归查询<br>2. 本地DNS服务器代替主机完成所有查询<br>3. 本地→根→顶级→权威→逐级返回<br>4. 本地DNS服务器将最终结果返回给主机<br><br><strong>特点：</strong><br>• 主机只需要一次查询<br>• 本地DNS服务器承担所有查询工作<br>• 对主机简单，对本地DNS服务器负担重<br><br><strong>图示：</strong><br>主机 →(递归)→ 本地DNS →(递归)→ 根DNS →...→ 权威DNS<br>结果逐级返回：<br>权威DNS → 根DNS → 本地DNS → 主机",
    "context": "大纲：DNS递归查询"
  },
  {
    "id": "ch6_007",
    "chapter": "ch6",
    "type": "process",
    "question": "DNS迭代查询",
    "answer": "<strong>迭代查询(Iterative Query)：</strong><br><br><strong>过程：</strong><br>1. 主机向本地DNS服务器发起递归查询<br>2. 本地DNS服务器向根DNS发起迭代查询<br>3. 根DNS返回顶级DNS地址（不是最终结果）<br>4. 本地DNS向顶级DNS查询，返回权威DNS地址<br>5. 本地DNS向权威DNS查询，获得最终IP<br>6. 本地DNS返回给主机<br><br><strong>特点：</strong><br>• 每次查询返回的是\"下一步该问谁\"<br>• 本地DNS服务器自己逐级查询<br>• 减轻了上级DNS服务器的负担<br><br><strong>实际中：</strong>通常主机到本地是递归，本地到其他是迭代",
    "context": "大纲：DNS迭代查询"
  },
  {
    "id": "ch6_008",
    "chapter": "ch6",
    "type": "compare",
    "question": "DNS递归查询与迭代查询对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>递归查询</th><th>迭代查询</th></tr>\n<tr><td>查询方式</td><td>被查询者负责找结果</td><td>被查询者返回下一步地址</td></tr>\n<tr><td>负担</td><td>被查询者负担重</td><td>查询者负担重</td></tr>\n<tr><td>通信次数</td><td>较少</td><td>较多</td></tr>\n<tr><td>典型使用</td><td>主机→本地DNS</td><td>本地DNS→根/顶级/权威</td></tr></table><br><strong>实际DNS查询流程：</strong><br>主机 →(递归)→ 本地DNS →(迭代)→ 根DNS<br>→(迭代)→ 顶级DNS →(迭代)→ 权威DNS<br><br>结果原路返回：权威DNS → 本地DNS → 主机",
    "context": "大纲：DNS查询方式对比"
  },
  {
    "id": "ch6_009",
    "chapter": "ch6",
    "type": "concept",
    "question": "DNS缓存机制",
    "answer": "<strong>DNS缓存(DNS Caching)：</strong><br><br><strong>作用：</strong>减少DNS查询次数，提高解析速度<br><br><strong>缓存位置：</strong><br>• 浏览器缓存<br>• 操作系统缓存（hosts文件）<br>• 本地DNS服务器缓存<br><br><strong>TTL(Time To Live)：</strong><br>• 每条DNS记录都有TTL（通常几小时到几天）<br>• TTL到期后缓存失效，需要重新查询<br><br><strong>缓存的工作：</strong><br>• 收到查询结果后缓存<br>• 下次查询相同域名时直接返回缓存<br>• 可能导致域名变更后一段时间内解析到旧IP<br><br><strong>hosts文件优先级高于DNS：</strong><br>系统先查hosts文件，再查DNS",
    "context": "大纲：DNS缓存"
  },
  {
    "id": "ch6_010",
    "chapter": "ch6",
    "type": "concept",
    "question": "FTP文件传输协议概述",
    "answer": "<strong>FTP(File Transfer Protocol)：</strong><br>用于在网络上进行文件传输的标准协议<br><br><strong>特点：</strong><br>• 使用TCP（可靠传输）<br>• 客户端/服务器模式<br>• 使用<strong>两条连接</strong>：控制连接+数据连接<br>• 端口20(数据)和21(控制)<br><br><strong>功能：</strong><br>• 文件上传和下载<br>• 目录浏览<br>• 文件重命名、删除<br>• 支持ASCII和二进制传输模式<br><br><strong>优缺点：</strong><br>• 优点：可靠、功能丰富<br>• 缺点：明文传输（不安全）、效率不高",
    "context": "大纲：FTP概述"
  },
  {
    "id": "ch6_011",
    "chapter": "ch6",
    "type": "concept",
    "question": "FTP模型、协议与端口",
    "answer": "<strong>FTP模型：</strong><br><br><strong>组成：</strong><br>• <strong>FTP服务器：</strong>存储文件，响应客户端请求<br>• <strong>FTP客户端：</strong>发起连接，上传/下载文件<br><br><strong>两条连接：</strong><br>• <strong>控制连接(端口21)：</strong><br>&nbsp;&nbsp;- 传输FTP命令和响应<br>&nbsp;&nbsp;- 整个会话期间保持<br>&nbsp;&nbsp;- 使用NVT ASCII<br><br>• <strong>数据连接(端口20)：</strong><br>&nbsp;&nbsp;- 传输文件数据<br>&nbsp;&nbsp;- 每次传输建立，传完释放<br>&nbsp;&nbsp;- 可以传输ASCII或二进制数据<br><br><strong>为什么需要两条连接？</strong><br>控制和数据分离，避免控制命令被大量数据阻塞",
    "context": "大纲：FTP模型"
  },
  {
    "id": "ch6_012",
    "chapter": "ch6",
    "type": "process",
    "question": "FTP控制连接",
    "answer": "<strong>FTP控制连接：</strong><br><br><strong>建立：</strong><br>• 客户端连接服务器21端口<br>• 整个FTP会话期间保持<br><br><strong>常用命令：</strong><br>• USER username：用户名<br>• PASS password：密码<br>• LIST：列出当前目录文件<br>• RETR filename：下载文件<br>• STOR filename：上传文件<br>• CWD directory：切换目录<br>• QUIT：退出<br><br><strong>响应码：</strong><br>• 1xx：肯定预备应答<br>• 2xx：肯定完成应答（220服务就绪）<br>• 3xx：肯定中间应答<br>• 4xx：暂时否定应答<br>• 5xx：永久否定应答（530登录失败）",
    "context": "大纲：FTP控制连接"
  },
  {
    "id": "ch6_013",
    "chapter": "ch6",
    "type": "process",
    "question": "FTP数据连接",
    "answer": "<strong>FTP数据连接：</strong><br><br><strong>建立时机：</strong>每次传输文件或目录列表时建立<br><br><strong>传输内容：</strong><br>• 文件数据<br>• 目录列表（LIST命令的结果）<br><br><strong>传输模式：</strong><br>• <strong>ASCII模式：</strong>文本文件，自动转换行结束符<br>• <strong>二进制模式：</strong>图片、程序等，原样传输<br><br><strong>数据连接的建立方式（两种模式）：</strong><br>• <strong>主动模式(PORT)：</strong>服务器主动连接客户端<br>• <strong>被动模式(PASV)：</strong>客户端主动连接服务器<br><br><strong>连接释放：</strong><br>文件传输完成后释放数据连接<br>但控制连接始终保持",
    "context": "大纲：FTP数据连接"
  },
  {
    "id": "ch6_014",
    "chapter": "ch6",
    "type": "process",
    "question": "FTP PORT主动模式",
    "answer": "<strong>PORT(主动)模式：</strong><br><br><strong>过程：</strong><br>1. 客户端用临时端口N连接服务器21端口（控制连接）<br>2. 客户端发送PORT命令，告知自己的数据端口N+1<br>3. 服务器用<strong>20端口</strong>主动连接客户端的N+1端口<br>4. 建立数据连接，传输数据<br><br><strong>问题：</strong><br>• 服务器主动连接客户端<br>• 若客户端在防火墙/NAT后面，服务器无法连接<br>• 这就是为什么需要被动模式<br><br><strong>PORT命令格式：</strong><br>PORT h1,h2,h3,h4,p1,p2<br>h1~h4=IP地址，p1*256+p2=端口号<br>如：PORT 192,168,1,10,4,1 = 192.168.1.10:1025",
    "context": "大纲：FTP主动模式"
  },
  {
    "id": "ch6_015",
    "chapter": "ch6",
    "type": "process",
    "question": "FTP PASV被动模式",
    "answer": "<strong>PASV(被动)模式：</strong><br><br><strong>过程：</strong><br>1. 客户端用临时端口N连接服务器21端口（控制连接）<br>2. 客户端发送PASV命令<br>3. 服务器返回自己的数据端口M<br>4. 客户端用临时端口N+1连接服务器的M端口<br>5. 建立数据连接，传输数据<br><br><strong>优点：</strong><br>• 客户端主动连接服务器<br>• 适用于客户端在防火墙/NAT后面的情况<br><br><strong>PASV响应格式：</strong><br>227 Entering Passive Mode (h1,h2,h3,h4,p1,p2)<br><br><strong>服务器数据端口：</strong><br>• 主动模式：固定20<br>• 被动模式：服务器临时分配（通常>1024）",
    "context": "大纲：FTP被动模式"
  },
  {
    "id": "ch6_016",
    "chapter": "ch6",
    "type": "compare",
    "question": "FTP PORT与PASV模式对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>PORT(主动)</th><th>PASV(被动)</th></tr>\n<tr><td>数据连接发起</td><td>服务器→客户端</td><td>客户端→服务器</td></tr>\n<tr><td>服务器数据端口</td><td>固定20</td><td>临时端口</td></tr>\n<tr><td>客户端端口</td><td>N+1</td><td>临时端口</td></tr>\n<tr><td>防火墙兼容</td><td>差（服务器主动连接）</td><td>好（客户端主动连接）</td></tr>\n<tr><td>NAT兼容</td><td>差</td><td>好</td></tr>\n<tr><td>典型场景</td><td>服务器无防火墙</td><td>客户端在NAT后</td></tr></table><br><strong>默认使用PASV：</strong>现代FTP客户端通常默认被动模式",
    "context": "大纲：FTP主动被动对比"
  },
  {
    "id": "ch6_017",
    "chapter": "ch6",
    "type": "concept",
    "question": "电子邮件系统概述",
    "answer": "<strong>电子邮件系统组成：</strong><br><br><strong>三个主要组件：</strong><br>1. <strong>用户代理(UA)：</strong>邮件客户端（Outlook、Thunderbird）<br>2. <strong>邮件服务器：</strong>发送和接收邮件<br>3. <strong>邮件传输协议：</strong>SMTP(发送)、POP3/IMAP(接收)<br><br><strong>邮件传输过程：</strong><br>1. 发件人用UA撰写邮件<br>2. UA通过SMTP将邮件发送到发件人邮件服务器<br>3. 发件人邮件服务器通过SMTP将邮件传送到收件人邮件服务器<br>4. 收件人邮件服务器将邮件存入收件人邮箱<br>5. 收件人用UA通过POP3/IMAP获取邮件<br><br><strong>关键点：</strong><br>• SMTP：推协议（发送）<br>• POP3/IMAP：拉协议（接收）",
    "context": "大纲：电子邮件系统"
  },
  {
    "id": "ch6_018",
    "chapter": "ch6",
    "type": "concept",
    "question": "SMTP简单邮件传输协议",
    "answer": "<strong>SMTP(Simple Mail Transfer Protocol)：</strong><br>用于发送电子邮件的应用层协议<br><br><strong>特点：</strong><br>• 使用TCP端口25<br>• 推模式(Push)：发送方主动推送<br>• 基于ASCII文本（命令和响应都是文本）<br>• 仅支持7位ASCII文本（需要MIME扩展）<br><br><strong>基本命令：</strong><br>• HELO：标识发送方<br>• MAIL FROM：发件人地址<br>• RCPT TO：收件人地址<br>• DATA：邮件内容<br>• QUIT：结束<br><br><strong>响应码：</strong><br>• 250：命令成功<br>• 550：邮箱不存在<br>• 354：开始输入邮件内容",
    "context": "大纲：SMTP协议"
  },
  {
    "id": "ch6_019",
    "chapter": "ch6",
    "type": "process",
    "question": "SMTP工作流程",
    "answer": "<strong>SMTP邮件传输流程：</strong><br><br>1. <strong>建立连接：</strong><br>• 客户端连接服务器25端口<br>• 服务器返回220(服务就绪)<br>• 客户端发送HELO命令<br><br>2. <strong>邮件传输：</strong><br>• MAIL FROM: &lt;sender@example.com&gt;<br>• RCPT TO: &lt;receiver@example.com&gt;<br>• DATA：开始传输邮件内容<br>• 邮件内容以\".\"单独一行结束<br><br>3. <strong>关闭连接：</strong><br>• QUIT命令<br>• 服务器返回221(关闭连接)<br><br><strong>注意：</strong><br>• SMTP使用TCP提供可靠传输<br>• 命令和响应都是ASCII文本",
    "context": "大纲：SMTP工作流程"
  },
  {
    "id": "ch6_020",
    "chapter": "ch6",
    "type": "process",
    "question": "SMTP连接建立与释放",
    "answer": "<strong>SMTP连接建立：</strong><br><br><strong>建立过程：</strong><br>S: 220 mail.example.com SMTP ready<br>C: HELO client.example.com<br>S: 250 Hello client.example.com<br><br><strong>邮件传输：</strong><br>C: MAIL FROM: &lt;alice@example.com&gt;<br>S: 250 OK<br>C: RCPT TO: &lt;bob@example.com&gt;<br>S: 250 OK<br>C: DATA<br>S: 354 Start mail input<br>C: [邮件内容]<br>C: .（单独一行表示结束）<br>S: 250 OK<br><br><strong>连接释放：</strong><br>C: QUIT<br>S: 221 mail.example.com closing<br><br><strong>S=Server, C=Client</strong>",
    "context": "大纲：SMTP连接"
  },
  {
    "id": "ch6_021",
    "chapter": "ch6",
    "type": "concept",
    "question": "POP3邮局协议",
    "answer": "<strong>POP3(Post Office Protocol v3)：</strong><br>用于接收电子邮件的协议<br><br><strong>特点：</strong><br>• 使用TCP端口110<br>• 拉模式(Pull)：客户端主动拉取<br>• 简单但功能有限<br><br><strong>两种模式：</strong><br>• <strong>下载并删除：</strong>邮件下载后从服务器删除<br>• <strong>下载并保留：</strong>邮件下载后保留在服务器<br><br><strong>认证过程：</strong><br>• USER username：用户名<br>• PASS password：密码<br>• 或使用APOP命令（加密认证）<br><br><strong>常用命令：</strong><br>• LIST：列出邮件<br>• RETR n：获取第n封邮件<br>• DELE n：删除第n封邮件<br>• QUIT：退出",
    "context": "大纲：POP3协议"
  },
  {
    "id": "ch6_022",
    "chapter": "ch6",
    "type": "process",
    "question": "POP3工作流程",
    "answer": "<strong>POP3工作流程：</strong><br><br>1. <strong>认证阶段(Authorization)：</strong><br>S: +OK POP3 server ready<br>C: USER alice<br>S: +OK<br>C: PASS password<br>S: +OK logged in<br><br>2. <strong>事务阶段(Transaction)：</strong><br>C: LIST<br>S: +OK 2 messages (320 octets)<br>S: 1 120<br>S: 2 200<br>C: RETR 1<br>S: [邮件内容]<br>C: DELE 1<br>S: +OK message 1 deleted<br><br>3. <strong>更新阶段(Update)：</strong><br>C: QUIT<br>S: +OK POP3 server signing off<br>（服务器删除标记的邮件）",
    "context": "大纲：POP3工作流程"
  },
  {
    "id": "ch6_023",
    "chapter": "ch6",
    "type": "concept",
    "question": "IMAP协议",
    "answer": "<strong>IMAP(Internet Message Access Protocol)：</strong><br>功能更强大的邮件接收协议<br><br><strong>特点：</strong><br>• 使用TCP端口143<br>• 邮件保存在服务器上<br>• 支持在线管理邮件（创建文件夹、移动、搜索）<br>• 支持部分获取（只获取邮件头或指定部分）<br>• 支持多客户端同步<br><br><strong>与POP3的区别：</strong><br>• POP3：下载后管理（本地管理）<br>• IMAP：在线管理（服务器端管理）<br>• IMAP支持离线操作，同步后更新服务器<br><br><strong>优点：</strong><br>• 多设备同步<br>• 节省本地存储<br>• 可在线搜索和管理<br><br><strong>缺点：</strong><br>• 需要更多服务器资源<br>• 依赖网络连接",
    "context": "大纲：IMAP协议"
  },
  {
    "id": "ch6_024",
    "chapter": "ch6",
    "type": "compare",
    "question": "SMTP、POP3与IMAP对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>SMTP</th><th>POP3</th><th>IMAP</th></tr>\n<tr><td>方向</td><td>发送邮件</td><td>接收邮件</td><td>接收邮件</td></tr>\n<tr><td>端口</td><td>25(465/587)</td><td>110(995)</td><td>143(993)</td></tr>\n<tr><td>模式</td><td>推(Push)</td><td>拉(Pull)</td><td>拉(Pull)</td></tr>\n<tr><td>邮件存储</td><td>服务器间传输</td><td>下载到本地</td><td>服务器存储</td></tr>\n<tr><td>在线管理</td><td>-</td><td>不支持</td><td>支持</td></tr>\n<tr><td>多设备</td><td>-</td><td>差</td><td>好</td></tr></table>",
    "context": "大纲：邮件协议对比"
  },
  {
    "id": "ch6_025",
    "chapter": "ch6",
    "type": "concept",
    "question": "MIME多用途互联网邮件扩展",
    "answer": "<strong>MIME</strong>（多用途互联网邮件扩展）：<br><br><strong>为什么需要MIME</strong>：<br>SMTP只能传送7位ASCII码文本邮件，非英语国家的语言无法传送，也无法传送可执行文件和其他二进制对象<br><br><strong>MIME的作用</strong>：<br>在发送端发送的邮件中包含非ASCII码数据时，用MIME进行转换<br><br><strong>5个新的邮件首部字段</strong>：<br>① <strong>MIME版本</strong>（MIME-Version）<br>② <strong>内容描述</strong>（Content-Description）<br>③ <strong>内容标识</strong>（Content-ID）<br>④ <strong>内容类型</strong>（Content-Type）<br>⑤ <strong>传送编码</strong>（Content-Transfer-Encoding）<br><br><strong>三个主要内容</strong>：<br>① 定义了许多邮件内容的格式，对多媒体电子邮件的表示方法进行标准化<br>② 定义了<strong>传送编码</strong>，可对任何内容格式进行转换，而不会被邮件系统改变<br>③ 支持非ASCII码内容在SMTP上传输",
    "context": "大纲：MIME"
  },
  {
    "id": "ch6_026",
    "chapter": "ch6",
    "type": "concept",
    "question": "电子邮件格式",
    "answer": "<strong>邮件格式(RFC 5322)：</strong><br><br><strong>邮件结构：</strong><br>1. <strong>信封(Envelope)：</strong>传输所需信息<br>• MAIL FROM, RCPT TO<br><br>2. <strong>首部(Header)：</strong><br>• From: 发件人地址<br>• To: 收件人地址<br>• Subject: 主题<br>• Date: 日期<br>• Cc: 抄送<br>• Bcc: 密送<br>• Content-Type: MIME类型<br><br>3. <strong>正文(Body)：</strong><br>• 邮件内容<br>• 用空行与首部分隔<br>• 可以是纯文本或HTML<br><br><strong>MIME扩展：</strong><br>允许附件（Base64编码）",
    "context": "大纲：邮件格式"
  },
  {
    "id": "ch6_027",
    "chapter": "ch6",
    "type": "concept",
    "question": "Web邮件",
    "answer": "<strong>Web邮件(Webmail)：</strong><br>通过浏览器访问电子邮件<br><br><strong>代表：</strong>Gmail、Outlook.com、QQ邮箱<br><br><strong>与传统邮件的区别：</strong><br>• 不需要安装邮件客户端<br>• 通过HTTP/HTTPS访问<br>• 邮件存储在服务器上<br><br><strong>实现方式：</strong><br>• 用户通过HTTP提交邮件（不是SMTP）<br>• Web邮件服务器将邮件通过SMTP转发<br>• 接收时通过SMTP接收，用户通过HTTP查看<br><br><strong>协议使用：</strong><br>• 用户↔Web服务器：HTTP/HTTPS<br>• 服务器↔服务器：SMTP<br>• 可能还支持POP3/IMAP（用于第三方客户端）",
    "context": "大纲：Web邮件"
  },
  {
    "id": "ch6_028",
    "chapter": "ch6",
    "type": "concept",
    "question": "WWW万维网概述",
    "answer": "<strong>WWW(World Wide Web)：</strong><br>分布式超媒体系统<br><br><strong>三个核心标准：</strong><br>1. <strong>URL(统一资源定位符)：</strong>标识资源的位置<br>2. <strong>HTTP(超文本传输协议)：</strong>传输超文本<br>3. <strong>HTML(超文本标记语言)：</strong>描述页面内容<br><br><strong>工作原理：</strong><br>• 用户在浏览器输入URL<br>• 浏览器通过HTTP请求资源<br>• Web服务器返回HTML文档<br>• 浏览器渲染HTML并显示<br><br><strong>Web浏览器：</strong><br>• 发送HTTP请求<br>• 接收和渲染HTML<br>• 解释CSS和JavaScript<br>• 管理Cookie和缓存",
    "context": "大纲：WWW概述"
  },
  {
    "id": "ch6_029",
    "chapter": "ch6",
    "type": "concept",
    "question": "URL统一资源定位符详解",
    "answer": "<strong>URL(Uniform Resource Locator)：</strong><br>标识互联网上资源的地址<br><br><strong>格式：</strong><br><code>协议://主机名:端口/路径?查询#片段</code><br><br><strong>示例：</strong><br>https://www.example.com:443/path/page.html?query=1#section<br><br><strong>各部分说明：</strong><br>• <strong>协议：</strong>http、https、ftp等<br>• <strong>主机名：</strong>域名或IP地址<br>• <strong>端口：</strong>可选，默认http=80, https=443<br>• <strong>路径：</strong>资源在服务器上的位置<br>• <strong>查询：</strong>参数，以?开头，key=value形式<br>• <strong>片段：</strong>页面内的锚点，以#开头<br><br><strong>编码：</strong>URL中特殊字符需要百分号编码<br>如空格=%20, 中文=%E4%B8%AD",
    "context": "大纲：URL"
  },
  {
    "id": "ch6_030",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTTP超文本传输协议概述",
    "answer": "<strong>HTTP(HyperText Transfer Protocol)：</strong><br>Web的核心协议，用于传输超文本<br><br><strong>特点：</strong><br>• 使用TCP端口80（HTTPS用443）<br>• 请求-响应模型<br>• 无状态协议（不记录之前请求）<br>• 可扩展（通过头部字段）<br><br><strong>版本：</strong><br>• HTTP/1.0：非持久连接<br>• HTTP/1.1：持久连接（默认）<br>• HTTP/2：多路复用、头部压缩、服务器推送<br>• HTTP/3：基于QUIC(UDP)<br><br><strong>HTTPS = HTTP + TLS/SSL</strong><br>• 加密传输<br>• 身份验证<br>• 数据完整性",
    "context": "大纲：HTTP协议"
  },
  {
    "id": "ch6_031",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTTP请求报文格式（含SVG图示）",
    "answer": "<strong>HTTP请求报文：</strong><br><svg width=\"400\" height=\"100\" viewBox=\"0 0 400 100\"><rect x=\"5\" y=\"5\" width=\"390\" height=\"25\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"120\" y=\"22\" font-size=\"11\">请求行 (方法 URL 版本)</text><rect x=\"5\" y=\"30\" width=\"390\" height=\"25\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"100\" y=\"47\" font-size=\"11\">首部行 (Host, Accept, User-Agent...)</text><rect x=\"5\" y=\"55\" width=\"390\" height=\"10\" fill=\"#FFF9C4\" stroke=\"#333\"/><rect x=\"5\" y=\"65\" width=\"390\" height=\"25\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"130\" y=\"82\" font-size=\"11\">实体主体 (POST数据等)</text></svg><br>\n<strong>请求行：</strong><br><code>GET /index.html HTTP/1.1</code><br><br><strong>典型首部行：</strong><br>Host: www.example.com（必需）<br>User-Agent: Mozilla/5.0<br>Accept: text/html<br>Connection: keep-alive<br>Cookie: session=abc123",
    "context": "大纲：HTTP请求报文"
  },
  {
    "id": "ch6_032",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTTP请求方法",
    "answer": "<strong>HTTP请求方法</strong>：<br><table border=\"1\" cellpadding=\"4\" cellspacing=\"0\" style=\"border-collapse:collapse;font-size:13px\"><tr style=\"background:#e3f2fd\"><th>方法</th><th>说明</th></tr><tr><td><code>GET</code></td><td>请求读取URL标识的资源（最常用）</td></tr><tr><td><code>HEAD</code></td><td>请求读取URL标识资源的<strong>首部</strong>（不返回实体）</td></tr><tr><td><code>POST</code></td><td>给服务器添加信息（如提交表单）</td></tr><tr><td><code>PUT</code></td><td>在指明URL下存储一个文档</td></tr><tr><td><code>DELETE</code></td><td>删除指明URL所标志的资源</td></tr><tr><td><code>CONNECT</code></td><td>用于<strong>代理服务器</strong></td></tr><tr><td><code>TRACE</code></td><td>用来进行<strong>环回测试</strong>的请求报文</td></tr><tr><td><code>OPTION</code></td><td>请求一些选项的信息</td></tr></table><br><strong>408考法</strong>：GET vs POST是最常考的对比，GET参数在URL中，POST在实体体中",
    "context": "大纲：HTTP方法"
  },
  {
    "id": "ch6_033",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTTP响应报文格式（含SVG图示）",
    "answer": "<strong>HTTP响应报文：</strong><br><svg width=\"400\" height=\"100\" viewBox=\"0 0 400 100\"><rect x=\"5\" y=\"5\" width=\"390\" height=\"25\" fill=\"#FFCDD2\" stroke=\"#333\"/><text x=\"100\" y=\"22\" font-size=\"11\">状态行 (版本 状态码 原因短语)</text><rect x=\"5\" y=\"30\" width=\"390\" height=\"25\" fill=\"#C8E6C9\" stroke=\"#333\"/><text x=\"80\" y=\"47\" font-size=\"11\">首部行 (Content-Type, Content-Length...)</text><rect x=\"5\" y=\"55\" width=\"390\" height=\"10\" fill=\"#FFF9C4\" stroke=\"#333\"/><rect x=\"5\" y=\"65\" width=\"390\" height=\"25\" fill=\"#BBDEFB\" stroke=\"#333\"/><text x=\"130\" y=\"82\" font-size=\"11\">实体主体 (HTML文档等)</text></svg><br>\n<strong>状态行：</strong><br><code>HTTP/1.1 200 OK</code><br><br><strong>典型首部行：</strong><br>Content-Type: text/html; charset=UTF-8<br>Content-Length: 1234<br>Connection: keep-alive<br>Set-Cookie: session=abc123<br>Date: Mon, 01 Jan 2025 00:00:00 GMT",
    "context": "大纲：HTTP响应报文"
  },
  {
    "id": "ch6_034",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTTP状态码",
    "answer": "<strong>HTTP状态码(5类)：</strong><br><br><strong>1xx 信息：</strong><br>• 100 Continue：继续发送<br><br><strong>2xx 成功：</strong><br>• 200 OK：请求成功<br>• 201 Created：资源已创建<br>• 204 No Content：无内容<br><br><strong>3xx 重定向：</strong><br>• 301 Moved Permanently：永久重定向<br>• 302 Found：临时重定向<br>• 304 Not Modified：未修改（使用缓存）<br><br><strong>4xx 客户端错误：</strong><br>• 400 Bad Request：请求错误<br>• 403 Forbidden：禁止访问<br>• 404 Not Found：未找到<br><br><strong>5xx 服务器错误：</strong><br>• 500 Internal Server Error：服务器内部错误<br>• 502 Bad Gateway：网关错误<br>• 503 Service Unavailable：服务不可用",
    "context": "大纲：HTTP状态码"
  },
  {
    "id": "ch6_035",
    "chapter": "ch6",
    "type": "compare",
    "question": "HTTP版本对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>HTTP/1.0</th><th>HTTP/1.1</th><th>HTTP/2</th></tr>\n<tr><td>连接</td><td>非持久</td><td>持久(默认)</td><td>持久</td></tr>\n<tr><td>管线化</td><td>不支持</td><td>支持</td><td>支持</td></tr>\n<tr><td>多路复用</td><td>不支持</td><td>不支持</td><td>支持</td></tr>\n<tr><td>头部压缩</td><td>无</td><td>无</td><td>HPACK</td></tr>\n<tr><td>服务器推送</td><td>不支持</td><td>不支持</td><td>支持</td></tr>\n<tr><td>传输格式</td><td>文本</td><td>文本</td><td>二进制帧</td></tr></table><br><strong>HTTP/3：</strong>基于QUIC(UDP)，0-RTT建连，解决队头阻塞",
    "context": "大纲：HTTP版本对比"
  },
  {
    "id": "ch6_036",
    "chapter": "ch6",
    "type": "compare",
    "question": "持久连接与非持久连接",
    "answer": "<strong>非持久连接(HTTP/1.0默认)：</strong><br>• 每个请求/响应需要单独的TCP连接<br>• 下载一个网页需要多次TCP连接<br>• 每次都要三次握手+四次挥手<br><br><strong>持久连接(HTTP/1.1默认)：</strong><br>• 一个TCP连接可以传输多个请求/响应<br>• 减少TCP连接建立的开销<br><br><strong>两种方式：</strong><br>• <strong>非管线化：</strong>等待前一个响应后再发下一个请求<br>• <strong>管线化：</strong>连续发送多个请求，不等待响应<br><br><strong>例题：</strong>一个网页有1个HTML+3个图片<br>• 非持久：需要4个TCP连接（或串行1个）<br>• 持久非管线：1个TCP连接，串行4个请求<br>• 持久管线：1个TCP连接，并行4个请求",
    "context": "大纲：持久与非持久连接"
  },
  {
    "id": "ch6_037",
    "chapter": "ch6",
    "type": "concept",
    "question": "Cookie机制",
    "answer": "<strong>Cookie机制</strong>（HTTP状态保持）：<br><br>HTTP是无状态协议，Cookie用于跟踪用户活动<br><br><strong>工作流程</strong>：<br>① 用户首次访问使用Cookie的网站<br>② 服务器产生唯一的<strong>Cookie识别码</strong>，在后端数据库创建项目记录用户信息<br>③ 服务器在响应报文中设置 <code>Set-cookie: xxx</code> 首部<br>④ 浏览器收到后，在本地Cookie文件中添加：该服务器主机名 + Cookie识别码<br>⑤ 用户再次访问时，浏览器在请求报文中携带 <code>Cookie: xxx</code><br>⑥ 服务器根据Cookie识别码从数据库查到该用户信息<br><br><strong>特点</strong>：<br>• Cookie存储在<strong>客户端</strong>浏览器中<br>• 每次HTTP请求自动携带<br>• 可被用户禁用或篡改（安全性较低）<br>• 用途：登录状态、购物车、用户偏好等",
    "context": "大纲：Cookie"
  },
  {
    "id": "ch6_038",
    "chapter": "ch6",
    "type": "concept",
    "question": "Session机制",
    "answer": "<strong>Session：</strong>服务器端的状态管理机制<br><br><strong>工作过程：</strong><br>1. 客户端首次访问，服务器创建Session<br>2. 生成唯一的Session ID<br>3. 将Session ID通过Cookie发给客户端<br>4. 客户端后续请求携带Session ID<br>5. 服务器根据Session ID查找对应的Session数据<br><br><strong>Session存储：</strong>服务器端（内存、数据库、文件）<br><br><strong>Session过期：</strong><br>• 服务器设置超时时间<br>• 超时后Session被删除<br><br><strong>优点：</strong><br>• 数据存在服务器，更安全<br>• 可以存储大量数据<br><br><strong>缺点：</strong><br>• 占用服务器资源<br>• 分布式环境需要Session共享",
    "context": "大纲：Session"
  },
  {
    "id": "ch6_039",
    "chapter": "ch6",
    "type": "compare",
    "question": "Cookie与Session对比",
    "answer": "<table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>特性</th><th>Cookie</th><th>Session</th></tr>\n<tr><td>存储位置</td><td>客户端(浏览器)</td><td>服务器端</td></tr>\n<tr><td>安全性</td><td>较低(可被窃取)</td><td>较高</td></tr>\n<tr><td>数据大小</td><td>约4KB限制</td><td>无明确限制</td></tr>\n<tr><td>有效期</td><td>可设置长期</td><td>通常会话期间</td></tr>\n<tr><td>服务器负担</td><td>无</td><td>有</td></tr>\n<tr><td>跨域</td><td>可设置</td><td>不支持</td></tr>\n<tr><td>依赖关系</td><td>独立使用</td><td>通常依赖Cookie传递ID</td></tr></table><br><strong>选择：</strong>少量非敏感数据→Cookie，敏感/大量数据→Session",
    "context": "大纲：Cookie与Session对比"
  },
  {
    "id": "ch6_040",
    "chapter": "ch6",
    "type": "concept",
    "question": "Web缓存（代理服务器）",
    "answer": "<strong>Web缓存(Web Cache/代理服务器)：</strong><br><br><strong>工作原理：</strong><br>1. 浏览器请求先发给Web缓存<br>2. 缓存中有→直接返回（命中）<br>3. 缓存中没有→缓存向源服务器请求→缓存后返回<br><br><strong>优点：</strong><br>• 减少响应时间（缓存离用户近）<br>• 减少网络流量<br>• 减轻源服务器负担<br><br><strong>缓存验证：</strong><br>• <strong>If-Modified-Since：</strong>条件GET<br>• <strong>ETag：</strong>实体标签验证<br>• 304 Not Modified：使用缓存<br>• 200 OK：返回新内容<br><br><strong>CDN(内容分发网络)：</strong><br>分布式Web缓存，将内容推送到离用户最近的节点",
    "context": "大纲：Web缓存"
  },
  {
    "id": "ch6_041",
    "chapter": "ch6",
    "type": "concept",
    "question": "HTML超文本标记语言",
    "answer": "<strong>HTML(HyperText Markup Language)：</strong><br>描述网页内容的标准标记语言<br><br><strong>基本结构：</strong><br><code>&lt;!DOCTYPE html&gt;</code><br><code>&lt;html&gt;</code><br><code>&lt;head&gt;&lt;title&gt;标题&lt;/title&gt;&lt;/head&gt;</code><br><code>&lt;body&gt;页面内容&lt;/body&gt;</code><br><code>&lt;/html&gt;</code><br><br><strong>常用标签：</strong><br>• 标题：h1~h6<br>• 段落：p<br>• 链接：a href<br>• 图片：img src<br>• 表格：table/tr/td<br>• 表单：form/input/select<br>• 列表：ul/ol/li<br><br><strong>与CSS/JavaScript关系：</strong><br>• HTML：内容结构<br>• CSS：样式外观<br>• JavaScript：交互行为",
    "context": "大纲：HTML"
  },
  {
    "id": "ch6_042",
    "chapter": "ch6",
    "type": "process",
    "question": "从URL到页面显示的全过程",
    "answer": "<strong>完整过程：</strong><br><br><strong>1. URL解析：</strong><br>浏览器解析URL，提取协议、域名、路径<br><br><strong>2. DNS解析：</strong><br>查询域名对应的IP地址（浏览器缓存→系统缓存→本地DNS→迭代查询）<br><br><strong>3. 建立TCP连接：</strong><br>三次握手（HTTPS还需TLS握手）<br><br><strong>4. 发送HTTP请求：</strong><br>GET /index.html HTTP/1.1<br><br><strong>5. 服务器处理并响应：</strong><br>返回HTML文档（200 OK）<br><br><strong>6. 浏览器渲染：</strong><br>解析HTML→构建DOM树→解析CSS→构建CSSOM→合并→布局→绘制<br><br><strong>7. 加载子资源：</strong><br>遇到img/script/link标签→发起新的HTTP请求<br><br><strong>8. 关闭连接：</strong><br>四次挥手（持久连接可能保持）",
    "context": "大纲：URL到页面全过程"
  },
  {
    "id": "ch6_043",
    "chapter": "ch6",
    "type": "compare",
    "question": "各协议端口号汇总表",
    "answer": "<strong>常见协议端口号：</strong><br><table border=\"1\" cellpadding=\"5\" cellspacing=\"0\" style=\"border-collapse:collapse;\"><tr style=\"background:#e3f2fd\"><th>协议</th><th>端口</th><th>传输层</th><th>功能</th></tr>\n<tr><td>FTP数据</td><td>20</td><td>TCP</td><td>文件传输数据</td></tr>\n<tr><td>FTP控制</td><td>21</td><td>TCP</td><td>文件传输控制</td></tr>\n<tr><td>SSH</td><td>22</td><td>TCP</td><td>安全远程登录</td></tr>\n<tr><td>SMTP</td><td>25</td><td>TCP</td><td>发送邮件</td></tr>\n<tr><td>DNS</td><td>53</td><td>UDP/TCP</td><td>域名解析</td></tr>\n<tr><td>HTTP</td><td>80</td><td>TCP</td><td>Web服务</td></tr>\n<tr><td>POP3</td><td>110</td><td>TCP</td><td>接收邮件</td></tr>\n<tr><td>IMAP</td><td>143</td><td>TCP</td><td>接收邮件</td></tr>\n<tr><td>HTTPS</td><td>443</td><td>TCP</td><td>安全Web服务</td></tr>\n<tr><td>DHCP</td><td>67/68</td><td>UDP</td><td>动态地址分配</td></tr></table>",
    "context": "大纲：协议端口号"
  },
  {
    "id": "ch6_044",
    "chapter": "ch6",
    "type": "calc",
    "question": "408真题：HTTP响应时间计算",
    "answer": "<strong>408真题：</strong>一个网页有1个HTML文件(10KB)和3个图片(各100KB)，RTT=10ms，带宽1Mbps<br><br><strong>(1) 非持久连接(无并行)：</strong><br>每个对象需要：TCP握手(RTT) + HTTP请求/响应(发送时延+RTT)<br>HTML: 10ms + 80kb/1Mbps + 10ms = 10+80+10 = 100ms<br>图片×3: 3×(10+800+10) = 3×820 = 2460ms<br>总计: 100+2460 = <strong>2560ms</strong><br><br><strong>(2) 非持久连接(并行4连接)：</strong><br>HTML: 100ms<br>图片并行: max(820) = 820ms<br>总计: 100+820 = <strong>920ms</strong><br><br><strong>(3) 持久连接(流水线)：</strong><br>TCP握手: 10ms<br>HTML: 80+10 = 90ms<br>图片: 3×(800+10) = 2430ms<br>总计: 10+90+2430 = <strong>2530ms</strong>",
    "context": "408真题：HTTP响应时间"
  },
  {
    "id": "ch6_045",
    "chapter": "ch6",
    "type": "calc",
    "question": "应用层综合计算题",
    "answer": "<strong>综合例题：</strong><br>用户在浏览器输入www.example.com，假设：<br>DNS解析需要50ms，RTT=20ms，页面10KB，带宽10Mbps<br><br><strong>(1) DNS解析：</strong>50ms<br><br><strong>(2) TCP建立：</strong>1RTT = 20ms<br><br><strong>(3) HTTP请求+响应：</strong><br>发送请求: 很小，忽略<br>服务器处理: 假设20ms<br>传输: 80kb/10Mbps = 8ms<br>1RTT = 20ms<br>响应时间 = 20+8+20 = 48ms...<br><br><strong>总时间 = 50 + 20 + 48 = 118ms</strong><br><br><strong>(4) 若使用HTTPS：</strong><br>额外TLS握手: 2RTT = 40ms<br>总时间 = 50 + 20 + 40 + 48 = <strong>158ms</strong>",
    "context": "大纲：应用层综合计算"
  },
  {
    "id": "ch5_036",
    "chapter": "ch5",
    "type": "concept",
    "question": "Clark方法（解决糊涂窗口）",
    "answer": "<strong>Clark方法</strong>（接收方对策）：<br><br>目的：防止接收方通告小窗口，导致发送方发送小报文<br><br><strong>规则</strong>：接收方通告的窗口大小rwnd必须满足以下条件之一才发送窗口更新：<br>① <code>rwnd ≥ MSS</code>（窗口可容纳一个最大报文段）<br>② <code>rwnd ≥ 接收缓存的1/2</code>（窗口达到缓存一半以上）<br><br>若不满足条件，则通告<code>rwnd=0</code>，暂停发送方发送<br>等到接收方处理了足够数据、窗口增大到满足条件后，再发送窗口更新<br><br><strong>与Nagle算法的对比</strong>：<br>• <strong>Nagle算法</strong>：发送方对策，攒够数据再发<br>• <strong>Clark方法</strong>：接收方对策，小窗口通告为0<br>• 两者配合使用效果最佳<br><br><strong>408考法</strong>：常与Nagle算法一起出对比题，问如何解决糊涂窗口综合征",
    "context": "大纲：Clark方法"
  }
];
